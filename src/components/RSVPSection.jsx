import {
  Badge,
  Box,
  Button,
  FormControl,
  FormErrorMessage,
  FormLabel,
  HStack,
  Input,
  Modal,
  ModalBody,
  ModalContent,
  ModalOverlay,
  Select,
  Spinner,
  Text,
  Textarea,
  VStack,
  useToast
} from "@chakra-ui/react";
import { useState } from "react";
import Section from "./Section";

const DEADLINE = "January 31, 2027";

const defaultForm = {
  full_name: "",
  email: "",
  phone: "",
  attending: "",
  guest_count: "1",
  meal_choice: "",
  guest_names: [],
  message: ""
};

function RSVPSection() {
  const [form, setForm] = useState(defaultForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [lookupLoading, setLookupLoading] = useState(false);
  // Step: 'name' = entering name, 'form' = full form visible
  const [step, setStep] = useState("name");
  const [allowedSeats, setAllowedSeats] = useState(1);
  const [isCommingOnly, setIsCommingOnly] = useState(false);
  const toast = useToast();

  // Step 1 — look up the name
  const handleNameLookup = async () => {
    if (!form.full_name.trim()) {
      setErrors({ full_name: "Please enter your full name." });
      return;
    }

    setErrors({});
    setLookupLoading(true);
    try {
      const response = await fetch(
        `/api/rsvp?name=${encodeURIComponent(form.full_name.trim())}`,
        { cache: "no-store" }
      );
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(result.error || "Unable to check your reservation.");
      }

      setAllowedSeats(result.allowed_seats);
      setIsCommingOnly(Boolean(result.is_comming_only));
      setForm((previous) => ({
        ...previous,
        full_name: result.full_name,
        guest_count: result.allowed_seats > 1 ? "" : "1"
      }));
      setStep("form");
    } catch (error) {
      setErrors({
        full_name: error?.message || "Unable to check your reservation."
      });
    } finally {
      setLookupLoading(false);
    }
  };

  const validate = () => {
    const e = {};
    if (!form.full_name.trim()) e.full_name = "Please enter your full name.";
    if (!form.attending) e.attending = "Please select your attendance.";
    if (
      form.attending === "yes" &&
      allowedSeats > 1 &&
      !form.guest_count
    ) {
      e.guest_count = "Please select your number of guests.";
    }
    if (!form.email.trim()) e.email = "Please enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      e.email = "Please enter a valid email address.";
    if (form.attending === "yes") {
      const additionalGuestCount = Math.max(
        0,
        Number.parseInt(form.guest_count, 10) - 1
      );
      for (let index = 0; index < additionalGuestCount; index += 1) {
        if (!form.guest_names[index]?.trim()) {
          e[`guest_name_${index}`] =
            `Please enter the name of guest ${index + 1}.`;
        }
      }
    }
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith("guest_name_")) {
      const index = parseInt(name.split("_")[2], 10);
      setForm((prev) => {
        const guest_names = [...prev.guest_names];
        guest_names[index] = value;
        return { ...prev, guest_names };
      });
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
    if (name === "guest_count") {
      setErrors((prev) =>
        Object.fromEntries(
          Object.entries(prev).filter(([key]) => !key.startsWith("guest_name_"))
        )
      );
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: form.full_name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim() || null,
          attending: form.attending,
          guest_count: parseInt(form.guest_count, 10),
          meal_choice: form.meal_choice || null,
          guest_names:
            form.attending === "yes"
              ? form.guest_names
                  .slice(0, Math.max(0, parseInt(form.guest_count, 10) - 1))
                  .map((name) => name.trim())
              : [],
          message: form.message.trim() || null
        })
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.ok !== true) {
        throw new Error(result.error || "Unable to submit your RSVP.");
      }

      const isAttending = form.attending === "yes";
      toast({
        title: isAttending
          ? "Your reservation is confirmed."
          : "Response received.",
        description: result.emailSent
          ? isAttending
            ? "Thank you for confirming. We look forward to celebrating with you. A confirmation email is on its way."
            : "We have recorded your response and sent a confirmation email."
          : "Your RSVP was saved, but we couldn't send a confirmation email. Please contact us if you need confirmation.",
        status: isAttending ? "success" : "info",
        duration: 8000,
        isClosable: true,
        position: "top"
      });
      setForm(defaultForm);
      setStep("name");
      setAllowedSeats(1);
    } catch (err) {
      toast({
        title: "Something went wrong.",
        description:
          err?.message ?? "Please try again or contact our coordinator.",
        status: "error",
        duration: 6000,
        isClosable: true,
        position: "top"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Section
        id="rsvp"
        eyebrow="RSVP"
        title="Reserve Your Seat"
        verse={{
          text: "Encourage one another and build each other up.",
          reference: "1 Thessalonians 5:11"
        }}
        bg="offWhite"
      >
        <VStack spacing={{ base: 6, md: 8 }} maxW="2xl" mx="auto" w="full">
          {/* Header */}
          <VStack spacing={2}>
            <HStack spacing={3} justify="center" align="center">
              <Box w="10" h="px" bg="evergreen" opacity={0.6} />
              <Text
                fontFamily="heading"
                fontSize={{ base: "2xs", md: "xs" }}
                color="gold.500"
                letterSpacing="0.25em"
                textTransform="uppercase"
              >
                ✦
              </Text>
              <Box w="10" h="px" bg="evergreen" opacity={0.6} />
            </HStack>

            <Text
              fontFamily="heading"
              fontSize={{ base: "xl", md: "2xl" }}
              color="sage.800"
              letterSpacing="0.06em"
              fontWeight="300"
            >
              Confirm Your Attendance
            </Text>
            <Box w="16" h="px" bg="sage.200" />
          </VStack>

          <Text
            color="sage.600"
            fontSize="sm"
            lineHeight="tall"
            textAlign="center"
            maxW="xl"
          >
            As we have limited seating, we would sincerely appreciate your
            kind consideration in observing the number of seats allocated in
            your invitation. Thank you so much for your understanding and for
            helping us make this celebration comfortable and memorable for
            everyone.
          </Text>

          {step === "name" ? (
            /* ── Step 1: Name lookup ── */
            <VStack spacing={5} w="full">
              <Text color="sage.700" textAlign="center" fontSize="sm" maxW="sm">
                Enter your full name as it was written on your invitation so we
                can look up your reservation.
              </Text>

              <FormControl isRequired isInvalid={!!errors.full_name}>
                <FormLabel
                  color="sage.600"
                  fontWeight="normal"
                  fontSize="xs"
                  letterSpacing="0.12em"
                  textTransform="uppercase"
                >
                  Full Name
                </FormLabel>
                <Input
                  name="full_name"
                  value={form.full_name}
                  onChange={handleChange}
                  isDisabled={lookupLoading}
                  placeholder="e.g. Juan dela Cruz"
                  variant="flushed"
                  borderColor="sage.200"
                  _hover={{ borderColor: "sage.400" }}
                  _focus={{
                    borderColor: "sage.500",
                    boxShadow: "none"
                  }}
                  size="lg"
                  onKeyDown={(e) => e.key === "Enter" && handleNameLookup()}
                />
                <FormErrorMessage>{errors.full_name}</FormErrorMessage>
              </FormControl>

              <Button
                colorScheme="sage"
                size="lg"
                w="full"
                isLoading={lookupLoading}
                loadingText="Checking reservation"
                onClick={handleNameLookup}
                _hover={{ transform: "translateY(-1px)", boxShadow: "md" }}
              >
                Find My Reservation →
              </Button>

              <Text fontSize="xs" color="sage.500" textAlign="center">
                RSVP deadline:{" "}
                <Text as="span" fontWeight="semibold" color="sage.700">
                  {DEADLINE}
                </Text>
              </Text>
            </VStack>
          ) : (
            /* ── Step 2: Full form ── */
            <Box as="form" onSubmit={handleSubmit} w="full">
              <VStack spacing={5} w="full">
                {/* Guest name (read-only) + seat allowance badge */}
                <HStack
                  w="full"
                  px={0}
                  py={3}
                  borderBottom="1px solid"
                  borderColor="sage.100"
                  justify="space-between"
                  flexWrap="wrap"
                  gap={2}
                >
                  <VStack align="flex-start" spacing={0}>
                    <Text
                      fontSize="xs"
                      color="sage.600"
                      textTransform="uppercase"
                      letterSpacing="0.1em"
                    >
                      Reservation for
                    </Text>
                    <Text fontWeight="semibold" color="sage.800" fontSize="md">
                      {form.full_name}
                    </Text>
                  </VStack>
                  <HStack spacing={2}>
                    <Badge
                      colorScheme={allowedSeats > 1 ? "green" : "gray"}
                      borderRadius="full"
                      px={3}
                      py={1}
                      fontSize="xs"
                    >
                      {allowedSeats > 1
                        ? `+${allowedSeats - 1} guest${allowedSeats - 1 > 1 ? "s" : ""} allowed`
                        : "Solo seat"}
                    </Badge>
                    <Button
                      size="xs"
                      variant="ghost"
                      colorScheme="sage"
                      onClick={() => {
                        setStep("name");
                        setErrors({});
                      }}
                    >
                      Edit
                    </Button>
                  </HStack>
                </HStack>

                {/* Email + Phone */}
                <HStack
                  w="full"
                  spacing={4}
                  flexDir={{ base: "column", sm: "row" }}
                  align="flex-start"
                >
                  <FormControl isRequired isInvalid={!!errors.email}>
                    <FormLabel
                      color="sage.600"
                      fontWeight="normal"
                      fontSize="xs"
                      letterSpacing="0.12em"
                      textTransform="uppercase"
                    >
                      Email
                    </FormLabel>
                    <Input
                      name="email"
                      type="email"
                      autoComplete="email"
                      maxLength={254}
                      isRequired
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@email.com"
                      variant="flushed"
                      borderColor="sage.200"
                      _hover={{ borderColor: "sage.400" }}
                      _focus={{ borderColor: "sage.500", boxShadow: "none" }}
                    />
                    <FormErrorMessage>{errors.email}</FormErrorMessage>
                  </FormControl>
                  <FormControl>
                    <FormLabel
                      color="sage.600"
                      fontWeight="normal"
                      fontSize="xs"
                      letterSpacing="0.12em"
                      textTransform="uppercase"
                    >
                      Phone{" "}
                      <Text as="span" color="sage.400">
                        (optional)
                      </Text>
                    </FormLabel>
                    <Input
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+63 917 000 0000"
                      variant="flushed"
                      borderColor="sage.200"
                      _hover={{ borderColor: "sage.400" }}
                      _focus={{ borderColor: "sage.500", boxShadow: "none" }}
                    />
                  </FormControl>
                </HStack>

                {/* Attendance */}
                <FormControl isRequired isInvalid={!!errors.attending}>
                  <FormLabel
                    color="sage.600"
                    fontWeight="normal"
                    fontSize="xs"
                    letterSpacing="0.12em"
                    textTransform="uppercase"
                  >
                    Will you be attending?
                  </FormLabel>
                  <Select
                    name="attending"
                    value={form.attending}
                    onChange={handleChange}
                    placeholder="Select your response"
                    variant="flushed"
                    borderColor="sage.200"
                    _hover={{ borderColor: "sage.400" }}
                    _focus={{ borderColor: "sage.500", boxShadow: "none" }}
                    size="lg"
                  >
                    <option value="yes">✅ Yes, I will be there!</option>
                    {!isCommingOnly && (
                      <option value="no">
                        ❌ Regretfully, I cannot attend
                      </option>
                    )}
                  </Select>
                  <FormErrorMessage>{errors.attending}</FormErrorMessage>
                </FormControl>

                {/* Guest count + Meal — only when attending */}
                {form.attending === "yes" && (
                  <VStack w="full" spacing={5}>
                    <HStack
                      w="full"
                      spacing={4}
                      flexDir={{ base: "column", sm: "row" }}
                      align="flex-start"
                    >
                      {allowedSeats > 0 && (
                        <FormControl
                          isRequired={allowedSeats > 1}
                          isInvalid={!!errors.guest_count}
                        >
                          <FormLabel
                            color="sage.600"
                            fontWeight="normal"
                            fontSize="xs"
                            letterSpacing="0.12em"
                            textTransform="uppercase"
                          >
                            Number of Guests
                          </FormLabel>
                          {allowedSeats === 1 ? (
                            <HStack
                              px={0}
                              py={2}
                              borderBottom="1px solid"
                              borderColor="sage.100"
                              spacing={2}
                            >
                              <Text color="sage.800" fontSize="sm">
                                1 guest (you)
                              </Text>
                              <Badge
                                colorScheme="gray"
                                borderRadius="full"
                                fontSize="xs"
                              >
                                No plus-one
                              </Badge>
                            </HStack>
                          ) : (
                            <Select
                              name="guest_count"
                              value={form.guest_count}
                              onChange={handleChange}
                              placeholder="Select number of guests"
                              variant="flushed"
                              borderColor="sage.200"
                              _hover={{ borderColor: "sage.400" }}
                              _focus={{
                                borderColor: "sage.500",
                                boxShadow: "none"
                              }}
                            >
                              {Array.from(
                                { length: allowedSeats },
                                (_, i) => i + 1
                              ).map((n) => (
                                <option key={n} value={n}>
                                  {n === 1
                                    ? "1 guest (just me)"
                                    : `${n} guests (me + ${n - 1})`}
                                </option>
                              ))}
                            </Select>
                          )}
                          <FormErrorMessage>
                            {errors.guest_count}
                          </FormErrorMessage>
                        </FormControl>
                      )}
                    </HStack>

                    {/* Guest names — only when there are allowed guests */}
                    {allowedSeats > 1 &&
                      parseInt(form.guest_count, 10) > 1 && (
                        <VStack w="full" spacing={3}>
                          <HStack justify="space-between" w="full">
                            <FormLabel
                              color="sage.600"
                              fontWeight="normal"
                              fontSize="xs"
                              letterSpacing="0.12em"
                              textTransform="uppercase"
                              m={0}
                            >
                              Additional Guest Names{" "}
                              <Text as="span" color="sage.400">
                                (required)
                              </Text>
                            </FormLabel>
                            <Badge
                              colorScheme="green"
                              borderRadius="full"
                              px={3}
                              py={1}
                              fontSize="xs"
                            >
                              {`+${parseInt(form.guest_count, 10) - 1} guest${parseInt(form.guest_count, 10) - 1 > 1 ? "s" : ""} selected`}
                            </Badge>
                          </HStack>
                          {Array.from(
                            { length: parseInt(form.guest_count, 10) - 1 },
                            (_, i) => i
                          ).map((i) => (
                            <FormControl
                              key={i}
                              isRequired
                              isInvalid={!!errors[`guest_name_${i}`]}
                            >
                              <FormLabel
                                color="sage.600"
                                fontWeight="normal"
                                fontSize="xs"
                                letterSpacing="0.12em"
                                textTransform="uppercase"
                              >
                                Guest {i + 1} Name
                              </FormLabel>
                              <Input
                                name={`guest_name_${i}`}
                                value={form.guest_names[i] || ""}
                                onChange={handleChange}
                                isRequired
                                placeholder={`Name of guest ${i + 1}`}
                                variant="flushed"
                                borderColor="sage.200"
                                _hover={{ borderColor: "sage.400" }}
                                _focus={{
                                  borderColor: "sage.500",
                                  boxShadow: "none"
                                }}
                              />
                              <FormErrorMessage>
                                {errors[`guest_name_${i}`]}
                              </FormErrorMessage>
                            </FormControl>
                          ))}
                        </VStack>
                      )}
                  </VStack>
                )}

                {/* Message */}
                <FormControl>
                  <FormLabel
                    color="sage.600"
                    fontWeight="normal"
                    fontSize="xs"
                    letterSpacing="0.12em"
                    textTransform="uppercase"
                  >
                    Message / Dietary notes{" "}
                    <Text as="span" color="sage.400">
                      (optional)
                    </Text>
                  </FormLabel>
                  <Textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Any allergies, special requests, or a note for the couple…"
                    variant="flushed"
                    borderColor="sage.200"
                    _hover={{ borderColor: "sage.400" }}
                    _focus={{ borderColor: "sage.500", boxShadow: "none" }}
                    rows={3}
                    resize="none"
                  />
                </FormControl>

                {/* Submit */}
                <Button
                  type="submit"
                  colorScheme="sage"
                  size="lg"
                  w="full"
                  isLoading={loading}
                  loadingText="Sending…"
                  _hover={{ transform: "translateY(-1px)", boxShadow: "md" }}
                  transition="all .2s"
                >
                  Send RSVP
                </Button>

                <Text fontSize="xs" color="sage.500" textAlign="center">
                  RSVP deadline:{" "}
                  <Text as="span" fontWeight="semibold" color="sage.700">
                    {DEADLINE}
                  </Text>
                </Text>
              </VStack>
            </Box>
          )}
        </VStack>
      </Section>
      <Modal
        isOpen={loading}
        onClose={() => {}}
        isCentered
        closeOnEsc={false}
        closeOnOverlayClick={false}
        motionPreset="fade"
      >
        <ModalOverlay bg="blackAlpha.500" backdropFilter="blur(3px)" />
        <ModalContent
          mx={4}
          maxW="sm"
          borderRadius="2xl"
          bg="offWhite"
          boxShadow="2xl"
        >
          <ModalBody py={10}>
            <VStack spacing={5} textAlign="center">
              <Spinner size="xl" color="sage.500" thickness="3px" />
              <VStack spacing={2}>
                <Text color="sage.800" fontFamily="heading" fontSize="xl">
                  Sending your RSVP
                </Text>
                <Text color="sage.600" fontSize="sm">
                  Please wait while we save your response and send your email.
                </Text>
              </VStack>
            </VStack>
          </ModalBody>
        </ModalContent>
      </Modal>
    </>
  );
}

export default RSVPSection;
