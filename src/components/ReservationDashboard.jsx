"use client";

import { useEffect, useState } from "react";
import { RepeatIcon, ViewIcon, ViewOffIcon } from "@chakra-ui/icons";
import {
  Badge,
  Box,
  Button,
  Checkbox,
  Container,
  Divider,
  Flex,
  FormControl,
  FormLabel,
  Heading,
  HStack,
  Input,
  InputGroup,
  InputRightElement,
  IconButton,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Select,
  SimpleGrid,
  Spinner,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Table,
  TableContainer,
  Tabs,
  Tbody,
  Td,
  Th,
  Thead,
  Text,
  Tr,
  VStack
} from "@chakra-ui/react";

const attendanceColors = {
  yes: "green",
  maybe: "yellow",
  no: "gray"
};

const reservationStatusStyles = {
  yes: { label: "Attending", color: "green" },
  no: { label: "Declined", color: "red" },
  maybe: { label: "Maybe", color: "yellow" },
  pending: { label: "Awaiting RSVP", color: "gray" },
  responded: { label: "Responded", color: "gray" }
};

function ReservationStatusBadge({ guest }) {
  const status =
    guest.reservation_status || (guest.has_responded ? "responded" : "pending");
  const { label, color } = reservationStatusStyles[status] ||
    reservationStatusStyles.responded;

  return (
    <Badge colorScheme={color} borderRadius="sm">
      {label}
    </Badge>
  );
}

function formatDate(value) {
  if (!value) return "—";
  return new Intl.DateTimeFormat("en-PH", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Manila"
  }).format(new Date(value));
}

function Detail({ label, children }) {
  return (
    <Box>
      <Text
        mb={1}
        color="sage.500"
        fontSize="xs"
        fontWeight="semibold"
        letterSpacing="0.12em"
        textTransform="uppercase"
      >
        {label}
      </Text>
      <Text color="sage.900" fontSize="sm" whiteSpace="pre-wrap">
        {children === undefined || children === null || children === ""
          ? "—"
          : children}
      </Text>
    </Box>
  );
}

function GuestSortHeader({ label, sortKey, sort, onSort, isNumeric = false }) {
  const isActive = sort.key === sortKey;
  const sortLabel = isActive
    ? sort.direction === "asc"
      ? "ascending"
      : "descending"
    : "none";

  return (
    <Th isNumeric={isNumeric} aria-sort={sortLabel}>
      <Box
        as="button"
        type="button"
        display="inline-flex"
        p={1}
        border="0"
        borderRadius="sm"
        bg="transparent"
        color="inherit"
        fontSize="inherit"
        fontWeight="inherit"
        letterSpacing="inherit"
        aria-label={`Sort by ${label}${isActive ? `, ${sortLabel}` : ""}`}
        onClick={() => onSort(sortKey)}
        _hover={{ color: "sage.900", bg: "sage.100" }}
        _focusVisible={{ outline: "2px solid", outlineColor: "sage.500" }}
      >
        <HStack spacing={1}>
          <Text as="span">{label}</Text>
          <Text as="span" aria-hidden="true" color="sage.500">
            {isActive ? (sort.direction === "asc" ? "↑" : "↓") : "↕"}
          </Text>
        </HStack>
      </Box>
    </Th>
  );
}

function CountMetric({ label, value, note }) {
  return (
    <Box
      p={4}
      border="1px solid"
      borderColor="sage.200"
      borderRadius="sm"
      bg="white"
    >
      <Text
        color="sage.500"
        fontSize="xs"
        fontWeight="semibold"
        letterSpacing="0.1em"
        textTransform="uppercase"
      >
        {label}
      </Text>
      <Text mt={2} color="sage.900" fontFamily="heading" fontSize="3xl">
        {value}
      </Text>
      <Text mt={1} color="sage.500" fontSize="xs">
        {note}
      </Text>
    </Box>
  );
}

function LoginPanel({ onLogin, message, loading }) {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    await onLogin(password, setError);
  }

  return (
    <Box
      minH="100svh"
      display="grid"
      placeItems="center"
      bg="sage.50"
      px={5}
      py={10}
    >
      <Box
        as="form"
        onSubmit={handleSubmit}
        w="full"
        maxW="md"
        p={{ base: 6, md: 8 }}
        border="1px solid"
        borderColor="sage.200"
        borderRadius="sm"
        bg="white"
        boxShadow="sm"
      >
        <Text
          color="sage.500"
          fontSize="xs"
          fontWeight="semibold"
          letterSpacing="0.16em"
          textTransform="uppercase"
        >
          Daryl & Cham
        </Text>
        <Heading mt={2} mb={6} size="md" color="sage.900">
          Reservation sign in
        </Heading>

        <Text as="label" display="block" mb={2} color="sage.700" fontSize="sm">
          Admin password
        </Text>
        <InputGroup>
          <Input
            autoComplete="current-password"
            autoFocus
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            pr="3rem"
            borderColor="sage.300"
            _focus={{ borderColor: "sage.600", boxShadow: "0 0 0 1px #527a3e" }}
          />
          <InputRightElement>
            <IconButton
              type="button"
              variant="ghost"
              size="sm"
              colorScheme="sage"
              aria-label={showPassword ? "Hide password" : "Show password"}
              title={showPassword ? "Hide password" : "Show password"}
              icon={showPassword ? <ViewOffIcon /> : <ViewIcon />}
              onClick={() => setShowPassword((visible) => !visible)}
            />
          </InputRightElement>
        </InputGroup>
        {(error || message) && (
          <Text mt={3} color="red.600" fontSize="sm" role="alert">
            {error || message}
          </Text>
        )}
        <Button
          type="submit"
          mt={5}
          w="full"
          colorScheme="sage"
          isLoading={loading}
          isDisabled={!password}
        >
          Sign in
        </Button>
      </Box>
    </Box>
  );
}

export default function ReservationDashboard() {
  const [authenticated, setAuthenticated] = useState(false);
  const [initialized, setInitialized] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginMessage, setLoginMessage] = useState("");
  const [reservations, setReservations] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [search, setSearch] = useState("");
  const [attendance, setAttendance] = useState("all");
  const [page, setPage] = useState(1);
  const [pageCount, setPageCount] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [guestPage, setGuestPage] = useState(1);
  const [guestPageCount, setGuestPageCount] = useState(1);
  const [guestTotal, setGuestTotal] = useState(0);
  const [guestParties, setGuestParties] = useState([]);
  const [guestSummary, setGuestSummary] = useState({
    confirmedRsvps: 0,
    confirmedPeople: 0,
    companions: 0,
    maybeRsvps: 0,
    maybePeople: 0,
    declinedRsvps: 0
  });
  const [guestLoading, setGuestLoading] = useState(false);
  const [guestError, setGuestError] = useState("");
  const [guestExporting, setGuestExporting] = useState(false);
  const [directoryGuests, setDirectoryGuests] = useState([]);
  const [directoryTotal, setDirectoryTotal] = useState(0);
  const [directoryPage, setDirectoryPage] = useState(1);
  const [directoryPageCount, setDirectoryPageCount] = useState(1);
  const [directorySort, setDirectorySort] = useState({
    key: "created",
    direction: "desc"
  });
  const [directoryLoading, setDirectoryLoading] = useState(false);
  const [directoryError, setDirectoryError] = useState("");
  const [directoryReload, setDirectoryReload] = useState(0);
  const [guestDetails, setGuestDetails] = useState(null);
  const [resendingGuestEmail, setResendingGuestEmail] = useState(false);
  const [guestEmailMessage, setGuestEmailMessage] = useState("");
  const [guestEmailError, setGuestEmailError] = useState(false);
  const [confirmNotAttending, setConfirmNotAttending] = useState(false);
  const [confirmAttending, setConfirmAttending] = useState(false);
  const [updatingGuestAttendance, setUpdatingGuestAttendance] = useState(false);
  const [guestAttendanceError, setGuestAttendanceError] = useState("");
  const [isGuestModalOpen, setIsGuestModalOpen] = useState(false);
  const [editingGuestId, setEditingGuestId] = useState("");
  const [guestToDelete, setGuestToDelete] = useState(null);
  const [guestDeleteLoading, setGuestDeleteLoading] = useState(false);
  const [guestDeleteError, setGuestDeleteError] = useState("");
  const [guestCreateLoading, setGuestCreateLoading] = useState(false);
  const [guestCreateError, setGuestCreateError] = useState("");
  const [guestForm, setGuestForm] = useState({
    full_name: "",
    allowed_seats: "0",
    is_comming_only: false
  });

  useEffect(() => {
    let active = true;

    fetch("/api/admin/session", { cache: "no-store" })
      .then(async (response) => {
        const result = await response.json().catch(() => ({}));
        if (!active) return;
        if (response.ok && result.authenticated) {
          setAuthenticated(true);
        } else if (response.status === 503) {
          setLoginMessage(result.error || "Admin sign-in is not configured.");
        }
      })
      .catch(() => {
        if (active)
          setLoginMessage("Unable to reach the reservations service.");
      })
      .finally(() => {
        if (active) setInitialized(true);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!authenticated || activeTab !== 0) return undefined;

    const controller = new AbortController();
    const timer = setTimeout(
      async () => {
        setLoading(true);
        setError("");
        const params = new URLSearchParams({
          q: search,
          attendance,
          page: String(page)
        });

        try {
          const response = await fetch(`/api/admin/rsvps?${params}`, {
            cache: "no-store",
            signal: controller.signal
          });
          const result = await response.json().catch(() => ({}));

          if (response.status === 401) {
            setAuthenticated(false);
            setReservations([]);
            return;
          }
          if (!response.ok) {
            throw new Error(result.error || "Unable to load reservations.");
          }

          setReservations(result.rsvps);
          setTotal(result.total);
          setPageCount(result.pageCount);
          setSelectedId((current) =>
            result.rsvps.some((reservation) => reservation.id === current)
              ? current
              : result.rsvps[0]?.id || ""
          );
        } catch (requestError) {
          if (requestError.name !== "AbortError") {
            setError(requestError.message || "Unable to load reservations.");
          }
        } finally {
          if (!controller.signal.aborted) setLoading(false);
        }
      },
      search ? 250 : 0
    );

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [authenticated, activeTab, search, attendance, page]);

  useEffect(() => {
    if (!authenticated || activeTab !== 1) return undefined;

    const controller = new AbortController();
    const timer = setTimeout(
      async () => {
        setGuestLoading(true);
        setGuestError("");
        const params = new URLSearchParams({
          q: search,
          page: String(guestPage)
        });

        try {
          const response = await fetch(`/api/admin/guest-count?${params}`, {
            cache: "no-store",
            signal: controller.signal
          });
          const result = await response.json().catch(() => ({}));

          if (response.status === 401) {
            setAuthenticated(false);
            setGuestParties([]);
            return;
          }
          if (!response.ok) {
            throw new Error(result.error || "Unable to load guest counts.");
          }

          setGuestSummary(result.summary);
          setGuestTotal(result.total);
          setGuestPageCount(result.pageCount);
          setGuestParties(result.parties);
        } catch (requestError) {
          if (requestError.name !== "AbortError") {
            setGuestError(
              requestError.message || "Unable to load guest counts."
            );
          }
        } finally {
          if (!controller.signal.aborted) setGuestLoading(false);
        }
      },
      search ? 250 : 0
    );

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [authenticated, activeTab, search, guestPage, directoryReload]);

  useEffect(() => {
    if (!authenticated || activeTab !== 2) return undefined;

    const controller = new AbortController();
    const timer = setTimeout(
      async () => {
        setDirectoryLoading(true);
        setDirectoryError("");
        const params = new URLSearchParams({
          q: search,
          page: String(directoryPage),
          sort: directorySort.key,
          direction: directorySort.direction
        });

        try {
          const response = await fetch(`/api/admin/guests?${params}`, {
            cache: "no-store",
            signal: controller.signal
          });
          const result = await response.json().catch(() => ({}));

          if (response.status === 401) {
            setAuthenticated(false);
            setDirectoryGuests([]);
            return;
          }
          if (!response.ok) {
            throw new Error(result.error || "Unable to load the guest list.");
          }

          setDirectoryGuests(result.guests);
          setDirectoryTotal(result.total);
          setDirectoryPageCount(result.pageCount);
        } catch (requestError) {
          if (requestError.name !== "AbortError") {
            setDirectoryError(
              requestError.message || "Unable to load the guest list."
            );
          }
        } finally {
          if (!controller.signal.aborted) setDirectoryLoading(false);
        }
      },
      search ? 250 : 0
    );

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [
    authenticated,
    activeTab,
    search,
    directoryPage,
    directorySort,
    directoryReload
  ]);

  async function handleLogin(password, setError) {
    setLoginLoading(true);
    setLoginMessage("");
    try {
      const response = await fetch("/api/admin/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password })
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (response.status === 503) setLoginMessage(result.error);
        else setError(result.error || "Sign in failed.");
        return;
      }
      setAuthenticated(true);
    } catch {
      setError("Unable to reach the reservations service.");
    } finally {
      setLoginLoading(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/session", { method: "DELETE" });
    setAuthenticated(false);
    setReservations([]);
    setSelectedId("");
    setGuestParties([]);
    setDirectoryGuests([]);
  }

  function openCreateGuestModal() {
    setEditingGuestId("");
    setGuestForm({
      full_name: "",
      allowed_seats: "0",
      is_comming_only: false
    });
    setGuestCreateError("");
    setIsGuestModalOpen(true);
  }

  function openEditGuestModal(guest) {
    setEditingGuestId(guest.id);
    setGuestForm({
      full_name: guest.full_name,
      allowed_seats: String(guest.allowed_seats),
      is_comming_only: guest.is_comming_only
    });
    setGuestCreateError("");
    setIsGuestModalOpen(true);
  }

  async function handleSaveGuest(event) {
    event.preventDefault();
    setGuestCreateLoading(true);
    setGuestCreateError("");

    try {
      const response = await fetch(
        editingGuestId
          ? `/api/admin/guests/${encodeURIComponent(editingGuestId)}`
          : "/api/admin/guests",
        {
          method: editingGuestId ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            full_name: guestForm.full_name.trim(),
            allowed_seats: Number(guestForm.allowed_seats),
            is_comming_only: guestForm.is_comming_only
          })
        }
      );
      const result = await response.json().catch(() => ({}));

      if (response.status === 401) {
        setAuthenticated(false);
        throw new Error("Your admin session expired. Please sign in again.");
      }
      if (!response.ok) {
        throw new Error(result.error || "Unable to save the guest.");
      }

      setIsGuestModalOpen(false);
      setEditingGuestId("");
      setGuestForm({
        full_name: "",
        allowed_seats: "0",
        is_comming_only: false
      });
      setSearch("");
      setDirectoryPage(1);
      setDirectoryReload((current) => current + 1);
    } catch (requestError) {
      setGuestCreateError(
        requestError.message || "Unable to create the guest."
      );
    } finally {
      setGuestCreateLoading(false);
    }
  }

  async function handleDeleteGuest() {
    if (!guestToDelete) return;

    setGuestDeleteLoading(true);
    setGuestDeleteError("");
    try {
      const response = await fetch(
        `/api/admin/guests/${encodeURIComponent(guestToDelete.id)}`,
        { method: "DELETE" }
      );
      const result = await response.json().catch(() => ({}));

      if (response.status === 401) {
        setAuthenticated(false);
        throw new Error("Your admin session expired. Please sign in again.");
      }
      if (!response.ok) {
        throw new Error(result.error || "Unable to delete the guest.");
      }

      setGuestToDelete(null);
      setSearch("");
      setDirectoryPage(1);
      setDirectoryReload((current) => current + 1);
    } catch (requestError) {
      setGuestDeleteError(
        requestError.message || "Unable to delete the guest."
      );
    } finally {
      setGuestDeleteLoading(false);
    }
  }

  async function resendGuestConfirmation() {
    if (!guestDetails?.reservation?.id) return;

    setResendingGuestEmail(true);
    setGuestEmailMessage("");
    setGuestEmailError(false);
    setGuestAttendanceError("");
    try {
      const response = await fetch(
        `/api/admin/rsvps/${encodeURIComponent(guestDetails.reservation.id)}`,
        { method: "POST" }
      );
      const result = await response.json().catch(() => ({}));

      if (response.status === 401) {
        setAuthenticated(false);
        throw new Error("Your admin session expired. Please sign in again.");
      }
      if (!response.ok) {
        throw new Error(result.error || "Unable to resend the RSVP email.");
      }

      setGuestEmailMessage(`Confirmation email sent to ${guestDetails.reservation.email}.`);
    } catch (requestError) {
      setGuestEmailError(true);
      setGuestEmailMessage(
        requestError.message || "Unable to resend the RSVP email."
      );
    } finally {
      setResendingGuestEmail(false);
    }
  }

  async function setGuestAttendance(attending) {
    if (!guestDetails?.id) return;

    setUpdatingGuestAttendance(true);
    setGuestAttendanceError("");
    try {
      const response = await fetch(
        `/api/admin/guests/${encodeURIComponent(guestDetails.id)}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ attending })
        }
      );
      const result = await response.json().catch(() => ({}));

      if (response.status === 401) {
        setAuthenticated(false);
        throw new Error("Your admin session expired. Please sign in again.");
      }
      if (!response.ok) {
        throw new Error(result.error || "Unable to update guest attendance.");
      }

      setGuestDetails((current) =>
        current
          ? {
              ...current,
              reservation_status: attending,
              admin_marked_not_attending: false,
              reservation: current.reservation
                ? { ...current.reservation, attending }
                : {
                    id: result.reservation.id,
                    attending,
                    guest_count: 1,
                    guest_names: [],
                    email: null,
                    phone: null,
                    meal_choice: null,
                    message: null,
                    submitted_at: new Date().toISOString()
                  }
            }
          : current
      );
      setGuestEmailMessage("");
      setGuestEmailError(false);
      setConfirmNotAttending(false);
      setConfirmAttending(false);
      setDirectoryReload((current) => current + 1);
    } catch (requestError) {
      setGuestAttendanceError(
        requestError.message || "Unable to update guest attendance."
      );
    } finally {
      setUpdatingGuestAttendance(false);
    }
  }

  async function downloadGuestList() {
    setGuestExporting(true);
    setGuestError("");

    try {
      const params = new URLSearchParams({ format: "xlsx", q: search });
      const response = await fetch(`/api/admin/guest-count?${params}`, {
        cache: "no-store"
      });

      if (!response.ok) {
        const result = await response.json().catch(() => ({}));
        if (response.status === 401) setAuthenticated(false);
        throw new Error(result.error || "Unable to download the guest list.");
      }

      const workbook = await response.blob();
      const url = window.URL.createObjectURL(workbook);
      const link = document.createElement("a");
      link.href = url;
      link.download = "confirmed-guests.xlsx";
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => window.URL.revokeObjectURL(url), 1000);
    } catch (requestError) {
      setGuestError(
        requestError.message || "Unable to download the guest list."
      );
    } finally {
      setGuestExporting(false);
    }
  }

  function refreshInvitationGuestList() {
    setSearch("");
    setDirectoryPage(1);
    setDirectoryError("");
    setDirectoryReload((current) => current + 1);
  }

  function toggleGuestSort(key) {
    setDirectorySort((current) => ({
      key,
      direction:
        current.key === key && current.direction === "asc" ? "desc" : "asc"
    }));
    setDirectoryPage(1);
  }

  if (!initialized) {
    return (
      <Box minH="100svh" display="grid" placeItems="center" bg="sage.50">
        <Spinner color="sage.600" />
      </Box>
    );
  }

  if (!authenticated) {
    return (
      <LoginPanel
        onLogin={handleLogin}
        message={loginMessage}
        loading={loginLoading}
      />
    );
  }

  const selected = reservations.find(
    (reservation) => reservation.id === selectedId
  );

  return (
    <Box minH="100svh" bg="sage.50" py={{ base: 5, md: 8 }}>
      <Container maxW="7xl" px={{ base: 4, md: 7 }}>
        <Flex align="center" justify="space-between" gap={4} wrap="wrap">
          <Box>
            <Text
              color="sage.500"
              fontSize="xs"
              fontWeight="semibold"
              letterSpacing="0.15em"
              textTransform="uppercase"
            >
              Daryl & Cham
            </Text>
            <Heading mt={1} size="lg" color="sage.900">
              Reservations
            </Heading>
          </Box>
          <HStack spacing={3}>
            <Badge colorScheme="sage" px={3} py={1} borderRadius="sm">
              {total} {total === 1 ? "response" : "responses"}
            </Badge>
            <Button
              size="sm"
              variant="outline"
              colorScheme="sage"
              onClick={handleLogout}
            >
              Sign out
            </Button>
          </HStack>
        </Flex>

        <Tabs
          mt={6}
          index={activeTab}
          onChange={setActiveTab}
          colorScheme="sage"
          variant="line"
        >
          <TabList>
            <Tab>Reservations</Tab>
            <Tab>Guest count</Tab>
            <Tab>Invitation guest list</Tab>
          </TabList>
          <TabPanels>
            <TabPanel px={0}>
              <Flex
                gap={3}
                align={{ base: "stretch", md: "center" }}
                direction={{ base: "column", md: "row" }}
              >
                <Input
                  aria-label="Search reservations"
                  maxW={{ md: "sm" }}
                  placeholder="Search name, email, or phone"
                  value={search}
                  onChange={(event) => {
                    setSearch(event.target.value);
                    setPage(1);
                    setGuestPage(1);
                    setDirectoryPage(1);
                  }}
                  bg="white"
                  borderColor="sage.200"
                />
                <Select
                  aria-label="Filter by attendance"
                  maxW={{ md: "xs" }}
                  value={attendance}
                  onChange={(event) => {
                    setAttendance(event.target.value);
                    setPage(1);
                  }}
                  bg="white"
                  borderColor="sage.200"
                >
                  <option value="all">All responses</option>
                  <option value="yes">Attending</option>
                  <option value="maybe">Maybe</option>
                  <option value="no">Not attending</option>
                </Select>
                <Text ml={{ md: "auto" }} color="sage.600" fontSize="sm">
                  Page {page} of {pageCount}
                </Text>
              </Flex>

              {error && (
                <Text mt={4} color="red.600" fontSize="sm" role="alert">
                  {error}
                </Text>
              )}

              <SimpleGrid
                mt={5}
                columns={{ base: 1, lg: 2 }}
                spacing={4}
                alignItems="start"
              >
                <Box
                  overflow="hidden"
                  border="1px solid"
                  borderColor="sage.200"
                  borderRadius="sm"
                  bg="white"
                >
                  {loading && reservations.length === 0 ? (
                    <Flex minH="220px" justify="center" align="center">
                      <Spinner color="sage.600" />
                    </Flex>
                  ) : reservations.length === 0 ? (
                    <Text px={5} py={8} color="sage.600" fontSize="sm">
                      No reservations found.
                    </Text>
                  ) : (
                    <VStack
                      align="stretch"
                      spacing={0}
                      divider={<Divider borderColor="sage.100" />}
                    >
                      {reservations.map((reservation) => (
                        <Button
                          key={reservation.id}
                          variant="ghost"
                          w="full"
                          h="auto"
                          justifyContent="flex-start"
                          whiteSpace="normal"
                          textAlign="left"
                          borderRadius="0"
                          px={4}
                          py={3}
                          bg={
                            selectedId === reservation.id ? "sage.50" : "white"
                          }
                          _hover={{ bg: "sage.50" }}
                          onClick={() => setSelectedId(reservation.id)}
                        >
                          <Flex
                            w="full"
                            align="center"
                            justify="space-between"
                            gap={3}
                          >
                            <Box minW={0}>
                              <Text
                                noOfLines={1}
                                color="sage.900"
                                fontSize="sm"
                                fontWeight="semibold"
                              >
                                {reservation.full_name}
                              </Text>
                              <Text mt={1} color="sage.500" fontSize="xs">
                                {formatDate(reservation.created_at)}
                              </Text>
                            </Box>
                            <Badge
                              flexShrink={0}
                              colorScheme={
                                attendanceColors[reservation.attending] ||
                                "gray"
                              }
                              borderRadius="sm"
                            >
                              {reservation.attending}
                            </Badge>
                          </Flex>
                        </Button>
                      ))}
                    </VStack>
                  )}
                  <Flex
                    justify="space-between"
                    align="center"
                    px={4}
                    py={3}
                    borderTop="1px solid"
                    borderColor="sage.100"
                  >
                    <Button
                      size="xs"
                      variant="outline"
                      colorScheme="sage"
                      isDisabled={page <= 1 || loading}
                      onClick={() => setPage((current) => current - 1)}
                    >
                      Previous
                    </Button>
                    <Text color="sage.500" fontSize="xs">
                      {loading ? "Updating…" : `${reservations.length} shown`}
                    </Text>
                    <Button
                      size="xs"
                      variant="outline"
                      colorScheme="sage"
                      isDisabled={page >= pageCount || loading}
                      onClick={() => setPage((current) => current + 1)}
                    >
                      Next
                    </Button>
                  </Flex>
                </Box>

                <Box
                  minH={{ base: "auto", lg: "360px" }}
                  border="1px solid"
                  borderColor="sage.200"
                  borderRadius="sm"
                  bg="white"
                >
                  {selected ? (
                    <Box p={{ base: 5, md: 6 }}>
                      <Flex align="flex-start" justify="space-between" gap={3}>
                        <Box>
                          <Text
                            color="sage.500"
                            fontSize="xs"
                            fontWeight="semibold"
                            letterSpacing="0.12em"
                            textTransform="uppercase"
                          >
                            Reservation details
                          </Text>
                          <Heading mt={1} size="md" color="sage.900">
                            {selected.full_name}
                          </Heading>
                        </Box>
                        <Badge
                          mt={1}
                          colorScheme={
                            attendanceColors[selected.attending] || "gray"
                          }
                          borderRadius="sm"
                        >
                          {selected.attending}
                        </Badge>
                      </Flex>

                      <Divider my={5} borderColor="sage.100" />
                      <SimpleGrid columns={{ base: 1, sm: 2 }} spacing={5}>
                        <Detail label="Email">{selected.email}</Detail>
                        <Detail label="Phone">{selected.phone}</Detail>
                        <Detail label="Party size">
                          {selected.guest_count}
                        </Detail>
                        <Detail label="Meal choice">
                          {selected.meal_choice}
                        </Detail>
                        <Detail label="Guest names">
                          {selected.guest_names?.join(", ") ||
                            "No additional names"}
                        </Detail>
                        <Detail label="Submitted">
                          {formatDate(selected.created_at)}
                        </Detail>
                      </SimpleGrid>

                      <Divider my={5} borderColor="sage.100" />
                      <Detail label="Message">{selected.message}</Detail>
                    </Box>
                  ) : (
                    <Flex minH="320px" justify="center" align="center" px={6}>
                      <Text color="sage.500" fontSize="sm" textAlign="center">
                        Select a reservation to see its details.
                      </Text>
                    </Flex>
                  )}
                </Box>
              </SimpleGrid>
            </TabPanel>

            <TabPanel px={0}>
              <Flex
                gap={3}
                align={{ base: "stretch", md: "center" }}
                direction={{ base: "column", md: "row" }}
              >
                <Input
                  aria-label="Search confirmed guests"
                  maxW={{ md: "sm" }}
                  placeholder="Search invitee or companion"
                  value={search}
                  onChange={(event) => {
                    setSearch(event.target.value);
                    setPage(1);
                    setGuestPage(1);
                    setDirectoryPage(1);
                  }}
                  bg="white"
                  borderColor="sage.200"
                />
                <Text ml={{ md: "auto" }} color="sage.600" fontSize="sm">
                  {guestTotal} confirmed parties · page {guestPage} of{" "}
                  {guestPageCount}
                </Text>
                <Button
                  colorScheme="sage"
                  variant="outline"
                  flexShrink={0}
                  isLoading={guestExporting}
                  onClick={downloadGuestList}
                >
                  Download Excel
                </Button>
              </Flex>

              {guestError && (
                <Text mt={4} color="red.600" fontSize="sm" role="alert">
                  {guestError}
                </Text>
              )}

              <SimpleGrid
                mt={5}
                columns={{ base: 1, sm: 2, lg: 3 }}
                spacing={3}
              >
                <CountMetric
                  label="Confirmed parties"
                  value={guestSummary.confirmedRsvps}
                  note="Invited guests who replied yes"
                />
                <CountMetric
                  label="People attending"
                  value={guestSummary.confirmedPeople}
                  note="Invitees plus companions"
                />
                <CountMetric
                  label="Companions"
                  value={guestSummary.companions}
                  note="Additional people included in party sizes"
                />
              </SimpleGrid>

              <Box
                mt={4}
                overflow="hidden"
                border="1px solid"
                borderColor="sage.200"
                borderRadius="sm"
                bg="white"
              >
                <TableContainer>
                  <Table size="sm">
                    <Thead bg="sage.50">
                      <Tr>
                        <Th color="sage.700">Invited guest</Th>
                        <Th color="sage.700">Accompanying guests</Th>
                        <Th isNumeric color="sage.700">
                          Party total
                        </Th>
                      </Tr>
                    </Thead>
                    <Tbody>
                      {guestLoading && guestParties.length === 0 ? (
                        <Tr>
                          <Td colSpan={3} py={8} textAlign="center">
                            <Spinner size="sm" color="sage.600" />
                          </Td>
                        </Tr>
                      ) : guestParties.length === 0 ? (
                        <Tr>
                          <Td colSpan={3} py={8} color="sage.600">
                            No confirmed parties found.
                          </Td>
                        </Tr>
                      ) : (
                        guestParties.map((party) => {
                          const extraCount = Math.max(0, party.guest_count - 1);
                          const unnamedCount = Math.max(
                            0,
                            extraCount - party.guest_names.length
                          );

                          return (
                            <Tr key={party.id}>
                              <Td fontWeight="medium">{party.full_name}</Td>
                              <Td>
                                {party.guest_names.length > 0
                                  ? party.guest_names.join(", ")
                                  : extraCount > 0
                                    ? `${extraCount} companion${extraCount === 1 ? "" : "s"} not named`
                                    : "None"}
                                {unnamedCount > 0 &&
                                party.guest_names.length > 0
                                  ? ` + ${unnamedCount} not named`
                                  : ""}
                              </Td>
                              <Td isNumeric fontWeight="semibold">
                                {party.guest_count}
                              </Td>
                            </Tr>
                          );
                        })
                      )}
                    </Tbody>
                  </Table>
                </TableContainer>
                <Flex
                  justify="space-between"
                  align="center"
                  px={4}
                  py={3}
                  borderTop="1px solid"
                  borderColor="sage.100"
                >
                  <Button
                    size="xs"
                    variant="outline"
                    colorScheme="sage"
                    isDisabled={guestPage <= 1 || guestLoading}
                    onClick={() => setGuestPage((current) => current - 1)}
                  >
                    Previous
                  </Button>
                  <Text color="sage.500" fontSize="xs">
                    {guestLoading
                      ? "Updating…"
                      : `${guestParties.length} parties shown`}
                  </Text>
                  <Button
                    size="xs"
                    variant="outline"
                    colorScheme="sage"
                    isDisabled={guestPage >= guestPageCount || guestLoading}
                    onClick={() => setGuestPage((current) => current + 1)}
                  >
                    Next
                  </Button>
                </Flex>
              </Box>
              <Text mt={3} color="sage.500" fontSize="xs">
                Overall totals include all responses; the table lists confirmed
                attendees.
              </Text>
            </TabPanel>

            <TabPanel px={0}>
              <Flex
                gap={3}
                align={{ base: "stretch", md: "center" }}
                direction={{ base: "column", md: "row" }}
              >
                <Input
                  aria-label="Search invitation guests"
                  maxW={{ md: "sm" }}
                  placeholder="Search guest names"
                  value={search}
                  onChange={(event) => {
                    setSearch(event.target.value);
                    setPage(1);
                    setGuestPage(1);
                    setDirectoryPage(1);
                  }}
                  bg="white"
                  borderColor="sage.200"
                />
                <Text ml={{ md: "auto" }} color="sage.600" fontSize="sm">
                  {directoryTotal} invited{" "}
                  {directoryTotal === 1 ? "guest" : "guests"}
                  {" · "}page {directoryPage} of {directoryPageCount}
                </Text>
                <HStack spacing={2}>
                  <IconButton
                    variant="outline"
                    colorScheme="sage"
                    onClick={refreshInvitationGuestList}
                    isLoading={directoryLoading}
                    loadingText=""
                    aria-label="Refresh invitation guest list"
                    title="Refresh guest list"
                    icon={<RepeatIcon />}
                  />
                  <Button colorScheme="sage" onClick={openCreateGuestModal}>
                    Add guest
                  </Button>
                </HStack>
              </Flex>

              {directoryError && (
                <Text mt={4} color="red.600" fontSize="sm" role="alert">
                  {directoryError}
                </Text>
              )}

              <Box
                mt={5}
                overflow="hidden"
                border="1px solid"
                borderColor="sage.200"
                borderRadius="sm"
                bg="white"
              >
                <TableContainer>
                  <Table size="sm">
                    <Thead bg="sage.50">
                      <Tr>
                        <GuestSortHeader
                          label="Guest"
                          sortKey="name"
                          sort={directorySort}
                          onSort={toggleGuestSort}
                        />
                        <GuestSortHeader
                          label="Seats"
                          sortKey="seats"
                          sort={directorySort}
                          onSort={toggleGuestSort}
                          isNumeric
                        />
                        <GuestSortHeader
                          label="Reservation status"
                          sortKey="status"
                          sort={directorySort}
                          onSort={toggleGuestSort}
                        />
                        <GuestSortHeader
                          label="Attendance"
                          sortKey="attendance"
                          sort={directorySort}
                          onSort={toggleGuestSort}
                        />
                        <GuestSortHeader
                          label="Date added"
                          sortKey="created"
                          sort={directorySort}
                          onSort={toggleGuestSort}
                        />
                        <Th color="sage.700">Actions</Th>
                      </Tr>
                    </Thead>
                    <Tbody>
                      {directoryLoading && directoryGuests.length === 0 ? (
                        <Tr>
                          <Td colSpan={6} py={8} textAlign="center">
                            <Spinner size="sm" color="sage.600" />
                          </Td>
                        </Tr>
                      ) : directoryGuests.length === 0 ? (
                        <Tr>
                          <Td colSpan={6} py={8} color="sage.600">
                            No invitation guests found.
                          </Td>
                        </Tr>
                      ) : (
                        directoryGuests.map((guest) => (
                          <Tr key={guest.id}>
                            <Td fontWeight="medium">{guest.full_name}</Td>
                            <Td isNumeric>{guest.allowed_seats}</Td>
                            <Td>
                              <ReservationStatusBadge guest={guest} />
                            </Td>
                            <Td>
                              {guest.is_comming_only
                                ? "Attendance required"
                                : "May decline"}
                            </Td>
                            <Td>{formatDate(guest.created_at)}</Td>
                            <Td>
                              <HStack spacing={2}>
                                <Button
                                  size="xs"
                                  variant="ghost"
                                  colorScheme="sage"
                                  onClick={() => {
                                    setGuestEmailMessage("");
                                    setGuestEmailError(false);
                                    setGuestAttendanceError("");
                                    setConfirmNotAttending(false);
                                    setConfirmAttending(false);
                                    setGuestDetails(guest);
                                  }}
                                >
                                  Details
                                </Button>
                                <Button
                                  size="xs"
                                  variant="outline"
                                  colorScheme="sage"
                                  onClick={() => openEditGuestModal(guest)}
                                >
                                  Edit
                                </Button>
                                <Button
                                  size="xs"
                                  variant="ghost"
                                  colorScheme="red"
                                  onClick={() => {
                                    setGuestDeleteError("");
                                    setGuestToDelete(guest);
                                  }}
                                >
                                  Delete
                                </Button>
                              </HStack>
                            </Td>
                          </Tr>
                        ))
                      )}
                    </Tbody>
                  </Table>
                </TableContainer>
                <Flex
                  justify="space-between"
                  align="center"
                  px={4}
                  py={3}
                  borderTop="1px solid"
                  borderColor="sage.100"
                >
                  <Button
                    size="xs"
                    variant="outline"
                    colorScheme="sage"
                    isDisabled={directoryPage <= 1 || directoryLoading}
                    onClick={() => setDirectoryPage((current) => current - 1)}
                  >
                    Previous
                  </Button>
                  <Text color="sage.500" fontSize="xs">
                    {directoryLoading
                      ? "Updating…"
                      : `${directoryGuests.length} guests shown`}
                  </Text>
                  <Button
                    size="xs"
                    variant="outline"
                    colorScheme="sage"
                    isDisabled={
                      directoryPage >= directoryPageCount || directoryLoading
                    }
                    onClick={() => setDirectoryPage((current) => current + 1)}
                  >
                    Next
                  </Button>
                </Flex>
              </Box>
            </TabPanel>
          </TabPanels>
        </Tabs>

        <Modal
          isOpen={isGuestModalOpen}
          onClose={() => setIsGuestModalOpen(false)}
          isCentered
          motionPreset="fade"
        >
          <ModalOverlay bg="blackAlpha.500" backdropFilter="blur(3px)" />
          <ModalContent mx={4} bg="sage.50" borderRadius="sm">
            <Box as="form" onSubmit={handleSaveGuest}>
              <ModalHeader color="sage.900" fontFamily="heading">
                {editingGuestId
                  ? "Edit invitation guest"
                  : "Add an invitation guest"}
              </ModalHeader>
              <ModalCloseButton type="button" />
              <ModalBody>
                <VStack spacing={5} align="stretch">
                  <FormControl isRequired>
                    <FormLabel color="sage.700">Guest name</FormLabel>
                    <Input
                      autoFocus
                      autoComplete="name"
                      maxLength={120}
                      value={guestForm.full_name}
                      onChange={(event) =>
                        setGuestForm((current) => ({
                          ...current,
                          full_name: event.target.value
                        }))
                      }
                      placeholder="Enter the name as it appears on the invitation"
                      bg="white"
                      borderColor="sage.200"
                    />
                  </FormControl>
                  <FormControl isRequired>
                    <FormLabel color="sage.700">Allowed seats</FormLabel>
                    <Select
                      value={guestForm.allowed_seats}
                      onChange={(event) =>
                        setGuestForm((current) => ({
                          ...current,
                          allowed_seats: event.target.value
                        }))
                      }
                      bg="white"
                      borderColor="sage.200"
                    >
                      {Array.from({ length: 11 }, (_, seats) => (
                        <option key={seats} value={seats}>
                          {seats} {seats === 1 ? "seat" : "seats"}
                        </option>
                      ))}
                    </Select>
                  </FormControl>
                  <Checkbox
                    colorScheme="sage"
                    isChecked={guestForm.is_comming_only}
                    onChange={(event) =>
                      setGuestForm((current) => ({
                        ...current,
                        is_comming_only: event.target.checked
                      }))
                    }
                  >
                    Attendance is required
                  </Checkbox>
                  {guestCreateError && (
                    <Text color="red.600" fontSize="sm" role="alert">
                      {guestCreateError}
                    </Text>
                  )}
                </VStack>
              </ModalBody>
              <ModalFooter gap={3}>
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setIsGuestModalOpen(false)}
                  isDisabled={guestCreateLoading}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  colorScheme="sage"
                  isLoading={guestCreateLoading}
                  isDisabled={!guestForm.full_name.trim()}
                >
                  {editingGuestId ? "Save changes" : "Create guest"}
                </Button>
              </ModalFooter>
            </Box>
          </ModalContent>
        </Modal>

        <Modal
          isOpen={Boolean(guestToDelete)}
          onClose={() => {
            if (!guestDeleteLoading) setGuestToDelete(null);
          }}
          isCentered
          motionPreset="fade"
        >
          <ModalOverlay bg="blackAlpha.500" backdropFilter="blur(3px)" />
          <ModalContent mx={4} bg="sage.50" borderRadius="sm">
            <ModalHeader color="sage.900" fontFamily="heading">
              Delete this guest?
            </ModalHeader>
            <ModalCloseButton isDisabled={guestDeleteLoading} />
            <ModalBody>
              <Text color="sage.700">
                Remove{" "}
                <Text
                  as="span"
                  color="sage.900"
                  fontWeight="bold"
                  textTransform="uppercase"
                >
                  {guestToDelete?.full_name}
                </Text>{" "}
                from the invitation guest list? Any reservation and RSVP they
                submitted will also be permanently deleted.
              </Text>
              {guestDeleteError && (
                <Text mt={3} color="red.600" fontSize="sm" role="alert">
                  {guestDeleteError}
                </Text>
              )}
            </ModalBody>
            <ModalFooter gap={3}>
              <Button
                variant="ghost"
                onClick={() => setGuestToDelete(null)}
                isDisabled={guestDeleteLoading}
              >
                Cancel
              </Button>
              <Button
                colorScheme="red"
                onClick={handleDeleteGuest}
                isLoading={guestDeleteLoading}
                loadingText="Deleting"
              >
                Delete guest
              </Button>
            </ModalFooter>
          </ModalContent>
        </Modal>

        <Modal
          isOpen={Boolean(guestDetails)}
          onClose={() => setGuestDetails(null)}
          isCentered
          size="lg"
          motionPreset="fade"
        >
          <ModalOverlay bg="blackAlpha.500" backdropFilter="blur(3px)" />
          <ModalContent mx={4} bg="sage.50" borderRadius="sm">
            <ModalHeader color="sage.900" fontFamily="heading">
              Guest details
            </ModalHeader>
            <ModalCloseButton />
            <ModalBody>
              {guestDetails && (
                <VStack align="stretch" spacing={5}>
                  <SimpleGrid columns={{ base: 1, sm: 2 }} spacing={4}>
                    <Detail label="Guest">{guestDetails.full_name}</Detail>
                    <Detail label="Allowed seats">
                      {guestDetails.allowed_seats}
                    </Detail>
                    <Detail label="Attendance requirement">
                      {guestDetails.is_comming_only
                        ? "Attendance required"
                        : "May decline"}
                    </Detail>
                    <Detail label="Reservation status">
                      <ReservationStatusBadge guest={guestDetails} />
                    </Detail>
                    <Detail label="Date added">
                      {formatDate(guestDetails.created_at)}
                    </Detail>
                    <Detail label="Last updated">
                      {formatDate(guestDetails.updated_at)}
                    </Detail>
                  </SimpleGrid>

                  {guestDetails.reservation && (
                    <>
                      <Divider borderColor="sage.200" />
                      <Text
                        color="sage.800"
                        fontSize="sm"
                        fontWeight="semibold"
                        textTransform="uppercase"
                        letterSpacing="0.1em"
                      >
                        Reservation details
                      </Text>
                      <SimpleGrid columns={{ base: 1, sm: 2 }} spacing={4}>
                        <Detail label="Email">
                          {guestDetails.reservation.email}
                        </Detail>
                        <Detail label="Phone">
                          {guestDetails.reservation.phone}
                        </Detail>
                        <Detail label="Party size">
                          {guestDetails.reservation.guest_count}
                        </Detail>
                        <Detail label="Meal choice">
                          {guestDetails.reservation.meal_choice}
                        </Detail>
                        <Detail label="Additional guests">
                          {guestDetails.reservation.guest_names.join(", ")}
                        </Detail>
                        <Detail label="Submitted">
                          {formatDate(guestDetails.reservation.submitted_at)}
                        </Detail>
                      </SimpleGrid>
                      <Detail label="Message">
                        {guestDetails.reservation.message}
                      </Detail>
                    </>
                  )}
                  <VStack align="stretch" spacing={3}>
                    <HStack
                      spacing={3}
                      flexDir={{ base: "column", sm: "row" }}
                      align={{ base: "stretch", sm: "center" }}
                    >
                      {guestDetails.reservation?.email &&
                        guestDetails.reservation.attending !== "no" && (
                          <Button
                            variant="outline"
                            colorScheme="sage"
                            onClick={resendGuestConfirmation}
                            isLoading={resendingGuestEmail}
                            loadingText="Sending"
                            isDisabled={updatingGuestAttendance}
                          >
                            Resend confirmation email
                          </Button>
                        )}
                      {guestDetails.reservation?.attending !== "no" &&
                        guestDetails.reservation_status !== "no" &&
                        !confirmNotAttending && (
                          <Button
                            variant="outline"
                            colorScheme="red"
                            onClick={() => {
                              setGuestAttendanceError("");
                              setConfirmNotAttending(true);
                            }}
                            isDisabled={resendingGuestEmail}
                          >
                            Mark as not attending
                          </Button>
                        )}
                      {guestDetails.reservation?.attending !== "yes" &&
                        guestDetails.reservation_status !== "yes" &&
                        !confirmAttending && (
                          <Button
                            variant="outline"
                            colorScheme="green"
                            onClick={() => {
                              setGuestAttendanceError("");
                              setConfirmAttending(true);
                            }}
                            isDisabled={resendingGuestEmail}
                          >
                            Mark as attending
                          </Button>
                        )}
                    </HStack>
                    {guestEmailMessage && (
                      <Text
                        color={guestEmailError ? "red.600" : "green.700"}
                        fontSize="sm"
                        role={guestEmailError ? "alert" : "status"}
                      >
                        {guestEmailMessage}
                      </Text>
                    )}
                    {confirmNotAttending && (
                      <Box
                        p={4}
                        border="1px solid"
                        borderColor="red.200"
                        borderRadius="sm"
                        bg="red.50"
                      >
                        <Text color="sage.800" fontSize="sm">
                          Confirm that {guestDetails.full_name} can no longer
                          attend? Their status will be updated to declined.
                        </Text>
                        {guestAttendanceError && (
                          <Text
                            mt={2}
                            color="red.600"
                            fontSize="sm"
                            role="alert"
                          >
                            {guestAttendanceError}
                          </Text>
                        )}
                        <HStack mt={3} justify="flex-end" spacing={2}>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => setConfirmNotAttending(false)}
                            isDisabled={updatingGuestAttendance}
                          >
                            Cancel
                          </Button>
                          <Button
                            size="sm"
                            colorScheme="red"
                            onClick={() => setGuestAttendance("no")}
                            isLoading={updatingGuestAttendance}
                            loadingText="Updating"
                          >
                            Confirm update
                          </Button>
                        </HStack>
                      </Box>
                    )}
                    {confirmAttending && (
                      <Box
                        p={4}
                        border="1px solid"
                        borderColor="green.200"
                        borderRadius="sm"
                        bg="green.50"
                      >
                        <Text color="sage.800" fontSize="sm">
                          Mark {guestDetails.full_name} as attending? This will
                          record one attendee.
                        </Text>
                        {guestAttendanceError && (
                          <Text
                            mt={2}
                            color="red.600"
                            fontSize="sm"
                            role="alert"
                          >
                            {guestAttendanceError}
                          </Text>
                        )}
                        <HStack mt={3} justify="flex-end" spacing={2}>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => setConfirmAttending(false)}
                            isDisabled={updatingGuestAttendance}
                          >
                            Cancel
                          </Button>
                          <Button
                            size="sm"
                            colorScheme="green"
                            onClick={() => setGuestAttendance("yes")}
                            isLoading={updatingGuestAttendance}
                            loadingText="Updating"
                          >
                            Confirm attending
                          </Button>
                        </HStack>
                      </Box>
                    )}
                  </VStack>
                </VStack>
              )}
            </ModalBody>
            <ModalFooter>
              <Button
                variant="outline"
                colorScheme="sage"
                onClick={() => setGuestDetails(null)}
              >
                Close
              </Button>
            </ModalFooter>
          </ModalContent>
        </Modal>
      </Container>
    </Box>
  );
}
