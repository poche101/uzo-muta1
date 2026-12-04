import { useEffect, useMemo, useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { format, formatDistanceToNow } from "date-fns";
import {
  CalendarDays,
  Check,
  ChevronDown,
  Cake,
  Inbox,
  LogOut,
  Mail,
  Phone,
  RefreshCw,
  Search,
  ShieldAlert,
  UserRound,
  Users,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import logoAsset from "@/assets/uzomuta-logo.png";
import {
  adminSignIn,
  adminSignOut,
  getAdminSession,
  listSubmissions,
  setReviewed,
  type AdminInquiry,
  type AdminRegistration,
} from "@/lib/admin.functions";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Inbox | Uzo Muta STEM admin" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminPage,
});

type Tab = "inquiries" | "registrations";
type Filter = "all" | "new" | "reviewed";

function AdminPage() {
  const fetchSession = useServerFn(getAdminSession);
  const session = useQuery({
    queryKey: ["admin", "session"],
    queryFn: () => fetchSession(),
    staleTime: 0,
  });

  return (
    <div className="admin-shell">
      {session.isPending ? (
        <div className="admin-center">
          <div className="admin-spinner" role="status" aria-label="Loading" />
        </div>
      ) : session.data?.authenticated ? (
        <Dashboard />
      ) : (
        <SignIn configured={session.data?.configured ?? true} />
      )}
    </div>
  );
}

function SignIn({ configured }: { configured: boolean }) {
  const queryClient = useQueryClient();
  const signIn = useServerFn(adminSignIn);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!password || busy) return;
    setBusy(true);
    setError("");
    try {
      const result = await signIn({ data: { password } });
      if (result.ok) {
        setPassword("");
        await queryClient.invalidateQueries({ queryKey: ["admin"] });
      } else {
        setError(result.error);
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="admin-center">
      <form className="admin-login" onSubmit={handleSubmit}>
        <span className="admin-login__logo">
          <img src={logoAsset} alt="Uzo Muta STEM" />
        </span>
        <h1>Admin inbox</h1>
        <p>Sign in to read inquiries and registration requests.</p>

        {!configured ? (
          <div className="admin-notice admin-notice--warn" role="alert">
            <ShieldAlert aria-hidden="true" />
            <span>
              Admin sign-in isn't set up yet. Add an <code>ADMIN_PASSWORD</code> secret to the
              project, then reload this page.
            </span>
          </div>
        ) : null}

        <label htmlFor="admin-password" className="form-label">
          Password
        </label>
        <Input
          id="admin-password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          disabled={!configured || busy}
          autoFocus
        />
        {error ? (
          <p className="form-error" role="alert">
            {error}
          </p>
        ) : null}
        <Button type="submit" size="lg" disabled={!configured || busy || !password}>
          {busy ? "Signing in…" : "Sign in"}
        </Button>
      </form>
    </div>
  );
}

function Dashboard() {
  const queryClient = useQueryClient();
  const fetchSubmissions = useServerFn(listSubmissions);
  const signOut = useServerFn(adminSignOut);
  const markReviewed = useServerFn(setReviewed);

  const [tab, setTab] = useState<Tab>("inquiries");
  const [filter, setFilter] = useState<Filter>("all");
  const [search, setSearch] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);
  const [notice, setNotice] = useState("");

  const submissions = useQuery({
    queryKey: ["admin", "submissions"],
    queryFn: () => fetchSubmissions(),
    refetchInterval: 30_000,
    refetchOnWindowFocus: true,
  });

  // A signed-out session (expired cookie) falls back to the sign-in screen.
  useEffect(() => {
    if (submissions.data && !submissions.data.ok && submissions.data.error === "unauthorized") {
      void queryClient.invalidateQueries({ queryKey: ["admin", "session"] });
    }
  }, [submissions.data, queryClient]);

  const data = submissions.data?.ok ? submissions.data : null;
  const reviewTracking = data?.reviewTracking ?? false;

  const toggleReviewed = useMutation({
    mutationFn: (input: { kind: "inquiry" | "registration"; id: string; reviewed: boolean }) =>
      markReviewed({ data: input }),
    onSuccess: (result) => {
      if (result.ok) {
        void queryClient.invalidateQueries({ queryKey: ["admin", "submissions"] });
      } else if (result.error === "unauthorized") {
        void queryClient.invalidateQueries({ queryKey: ["admin", "session"] });
      } else {
        setNotice("That change couldn't be saved. Please try again.");
      }
    },
  });

  const newInquiries = data ? data.inquiries.filter((item) => !item.reviewed_at).length : 0;
  const newRegistrations = data ? data.registrations.filter((item) => !item.reviewed_at).length : 0;
  const newTotal = reviewTracking ? newInquiries + newRegistrations : 0;

  useEffect(() => {
    document.title =
      newTotal > 0 ? `(${newTotal}) Inbox | Uzo Muta STEM admin` : "Inbox | Uzo Muta STEM admin";
  }, [newTotal]);

  const query = search.trim().toLowerCase();
  const inquiries = useMemo(() => {
    if (!data) return [];
    return data.inquiries.filter((item) => {
      if (filter === "new" && item.reviewed_at) return false;
      if (filter === "reviewed" && !item.reviewed_at) return false;
      if (!query) return true;
      return [
        item.contact_name,
        item.contact_email,
        item.organization,
        item.interest,
        item.message,
      ].some((value) => value?.toLowerCase().includes(query));
    });
  }, [data, filter, query]);

  const registrations = useMemo(() => {
    if (!data) return [];
    return data.registrations.filter((item) => {
      if (filter === "new" && item.reviewed_at) return false;
      if (filter === "reviewed" && !item.reviewed_at) return false;
      if (!query) return true;
      return [
        item.guardian_name,
        item.guardian_email,
        item.participant_name,
        item.program,
        item.notes,
      ].some((value) => value?.toLowerCase().includes(query));
    });
  }, [data, filter, query]);

  async function handleSignOut() {
    await signOut();
    queryClient.removeQueries({ queryKey: ["admin", "submissions"] });
    await queryClient.invalidateQueries({ queryKey: ["admin", "session"] });
  }

  const visibleCount = tab === "inquiries" ? inquiries.length : registrations.length;

  return (
    <>
      <header className="admin-bar">
        <div className="admin-bar__inner">
          <span className="admin-bar__logo">
            <img src={logoAsset} alt="Uzo Muta STEM" />
          </span>
          <span className="admin-bar__title">Inbox</span>
          <div className="admin-bar__actions">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => void submissions.refetch()}
              disabled={submissions.isFetching}
              aria-label="Refresh inbox"
            >
              <RefreshCw
                aria-hidden="true"
                className={submissions.isFetching ? "admin-spin" : undefined}
              />
              <span className="admin-hide-sm">Refresh</span>
            </Button>
            <Button type="button" variant="ghost" size="sm" onClick={() => void handleSignOut()}>
              <LogOut aria-hidden="true" />
              <span className="admin-hide-sm">Sign out</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="admin-main">
        <section className="admin-stats" aria-label="Summary">
          <StatTile
            icon={<Inbox aria-hidden="true" />}
            label="Inquiries"
            value={data?.inquiries.length}
            hint={reviewTracking ? `${newInquiries} new` : undefined}
          />
          <StatTile
            icon={<Users aria-hidden="true" />}
            label="Registrations"
            value={data?.registrations.length}
            hint={reviewTracking ? `${newRegistrations} new` : undefined}
          />
          <StatTile
            icon={<CalendarDays aria-hidden="true" />}
            label="Latest message"
            valueText={
              data?.inquiries[0]
                ? formatDistanceToNow(new Date(data.inquiries[0].created_at), { addSuffix: true })
                : data
                  ? "None yet"
                  : undefined
            }
          />
        </section>

        {data && !reviewTracking ? (
          <div className="admin-notice" role="note">
            <Check aria-hidden="true" />
            <span>
              Everything submitted on the website appears here. To also mark items as reviewed, run
              the database setup.
            </span>
          </div>
        ) : null}
        {notice ? (
          <div className="admin-notice admin-notice--warn" role="alert">
            <ShieldAlert aria-hidden="true" />
            <span>{notice}</span>
          </div>
        ) : null}
        {submissions.data && !submissions.data.ok && submissions.data.error === "failed" ? (
          <div className="admin-notice admin-notice--warn" role="alert">
            <ShieldAlert aria-hidden="true" />
            <span>The inbox couldn't load just now. Use Refresh to try again.</span>
          </div>
        ) : null}

        <div className="admin-toolbar">
          <div className="admin-tabs" role="tablist" aria-label="Submission type">
            <button
              type="button"
              role="tab"
              aria-selected={tab === "inquiries"}
              onClick={() => {
                setTab("inquiries");
                setOpenId(null);
              }}
            >
              Inquiries{" "}
              {reviewTracking && newInquiries > 0 ? (
                <span className="admin-badge">{newInquiries}</span>
              ) : null}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "registrations"}
              onClick={() => {
                setTab("registrations");
                setOpenId(null);
              }}
            >
              Registrations{" "}
              {reviewTracking && newRegistrations > 0 ? (
                <span className="admin-badge">{newRegistrations}</span>
              ) : null}
            </button>
          </div>

          <div className="admin-filters">
            {reviewTracking ? (
              <div className="admin-segment" role="group" aria-label="Filter by status">
                {(["all", "new", "reviewed"] as const).map((value) => (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={filter === value}
                    onClick={() => setFilter(value)}
                  >
                    {value === "all" ? "All" : value === "new" ? "New" : "Reviewed"}
                  </button>
                ))}
              </div>
            ) : null}
            <label className="admin-search">
              <Search aria-hidden="true" />
              <input
                type="search"
                placeholder="Search submissions…"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                aria-label="Search submissions"
              />
            </label>
          </div>
        </div>

        {submissions.isPending ? (
          <div className="admin-list" aria-busy="true">
            {[0, 1, 2].map((item) => (
              <div key={item} className="admin-skeleton" />
            ))}
          </div>
        ) : data && visibleCount === 0 ? (
          <div className="admin-empty">
            <Inbox aria-hidden="true" />
            <h2>
              {(tab === "inquiries" ? data.inquiries.length : data.registrations.length) === 0
                ? "Nothing here yet"
                : "No matches"}
            </h2>
            <p>
              {(tab === "inquiries" ? data.inquiries.length : data.registrations.length) === 0
                ? "New messages from the website will appear here the moment they're sent."
                : "Try a different search or filter."}
            </p>
          </div>
        ) : data ? (
          <ul className="admin-list">
            {tab === "inquiries"
              ? inquiries.map((item, index) => (
                  <InquiryRow
                    key={item.id}
                    item={item}
                    index={index}
                    open={openId === item.id}
                    onToggle={() => setOpenId(openId === item.id ? null : item.id)}
                    tracking={reviewTracking}
                    busy={toggleReviewed.isPending && toggleReviewed.variables?.id === item.id}
                    onReview={() =>
                      toggleReviewed.mutate({
                        kind: "inquiry",
                        id: item.id,
                        reviewed: !item.reviewed_at,
                      })
                    }
                  />
                ))
              : registrations.map((item, index) => (
                  <RegistrationRow
                    key={item.id}
                    item={item}
                    index={index}
                    open={openId === item.id}
                    onToggle={() => setOpenId(openId === item.id ? null : item.id)}
                    tracking={reviewTracking}
                    busy={toggleReviewed.isPending && toggleReviewed.variables?.id === item.id}
                    onReview={() =>
                      toggleReviewed.mutate({
                        kind: "registration",
                        id: item.id,
                        reviewed: !item.reviewed_at,
                      })
                    }
                  />
                ))}
          </ul>
        ) : null}
      </main>
    </>
  );
}

function StatTile({
  icon,
  label,
  value,
  valueText,
  hint,
}: {
  icon: React.ReactNode;
  label: string;
  value?: number | undefined;
  valueText?: string | undefined;
  hint?: string | undefined;
}) {
  return (
    <div className="admin-stat">
      <span className="admin-stat__icon">{icon}</span>
      <div>
        <p className="admin-stat__label">{label}</p>
        <p className="admin-stat__value">{valueText ?? (value === undefined ? "–" : value)}</p>
        {hint ? <p className="admin-stat__hint">{hint}</p> : null}
      </div>
    </div>
  );
}

function RowShell({
  index,
  open,
  isNew,
  title,
  subtitle,
  tags,
  createdAt,
  onToggle,
  children,
}: {
  index: number;
  open: boolean;
  isNew: boolean;
  title: string;
  subtitle: string;
  tags: string[];
  createdAt: string;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  const created = new Date(createdAt);
  return (
    <li
      className="admin-row"
      data-open={open}
      data-new={isNew}
      style={{ animationDelay: `${Math.min(index, 8) * 45}ms` }}
    >
      <button type="button" className="admin-row__summary" onClick={onToggle} aria-expanded={open}>
        <span className="admin-row__avatar" aria-hidden="true">
          <UserRound />
        </span>
        <span className="admin-row__main">
          <span className="admin-row__title">
            {title}
            {isNew ? <span className="admin-pill admin-pill--new">New</span> : null}
          </span>
          <span className="admin-row__subtitle">{subtitle}</span>
        </span>
        <span className="admin-row__tags">
          {tags.map((tag) => (
            <span key={tag} className="admin-pill">
              {tag}
            </span>
          ))}
        </span>
        <time className="admin-row__time" dateTime={createdAt} title={format(created, "PPPp")}>
          {formatDistanceToNow(created, { addSuffix: true })}
        </time>
        <ChevronDown aria-hidden="true" className="admin-row__chevron" />
      </button>
      <div className="admin-row__panel" hidden={!open}>
        {open ? children : null}
      </div>
    </li>
  );
}

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  if (children === null || children === undefined || children === "") return null;
  return (
    <div className="admin-detail">
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

function ReviewButton({
  reviewed,
  busy,
  onClick,
}: {
  reviewed: boolean;
  busy: boolean;
  onClick: () => void;
}) {
  return (
    <Button
      type="button"
      size="sm"
      variant={reviewed ? "outline" : "default"}
      onClick={onClick}
      disabled={busy}
    >
      <Check aria-hidden="true" />
      {busy ? "Saving…" : reviewed ? "Mark as new" : "Mark as reviewed"}
    </Button>
  );
}

function InquiryRow({
  item,
  index,
  open,
  onToggle,
  tracking,
  busy,
  onReview,
}: {
  item: AdminInquiry;
  index: number;
  open: boolean;
  onToggle: () => void;
  tracking: boolean;
  busy: boolean;
  onReview: () => void;
}) {
  const isBirthday = item.interest === "Birthday party";
  return (
    <RowShell
      index={index}
      open={open}
      isNew={tracking && !item.reviewed_at}
      title={item.contact_name}
      subtitle={item.message}
      tags={[item.interest]}
      createdAt={item.created_at}
      onToggle={onToggle}
    >
      <p className="admin-message">{item.message}</p>
      <dl className="admin-details">
        <Detail label="Email">
          <a href={`mailto:${item.contact_email}`}>
            <Mail aria-hidden="true" />
            {item.contact_email}
          </a>
        </Detail>
        <Detail label="Phone">
          {item.phone ? (
            <a href={`tel:${item.phone}`}>
              <Phone aria-hidden="true" />
              {item.phone}
            </a>
          ) : null}
        </Detail>
        <Detail label={isBirthday ? "Location or group" : "School or organization"}>
          {item.organization}
        </Detail>
        {isBirthday ? (
          <>
            <Detail label="Preferred date">
              <span className="admin-inline">
                <Cake aria-hidden="true" />
                {item.preferred_date
                  ? format(new Date(`${item.preferred_date}T00:00:00`), "PPP")
                  : null}
              </span>
            </Detail>
            <Detail label="Child's age">{item.child_age}</Detail>
            <Detail label="Participants">{item.participant_count}</Detail>
            <Detail label="Activities">{item.activity_preferences}</Detail>
          </>
        ) : null}
        <Detail label="Received">{format(new Date(item.created_at), "PPPp")}</Detail>
      </dl>
      <div className="admin-row__actions">
        <Button asChild size="sm" variant="secondary">
          <a
            href={`mailto:${item.contact_email}?subject=${encodeURIComponent("Re: your Uzo Muta STEM enquiry")}`}
          >
            <Mail aria-hidden="true" />
            Reply by email
          </a>
        </Button>
        {tracking ? (
          <ReviewButton reviewed={Boolean(item.reviewed_at)} busy={busy} onClick={onReview} />
        ) : null}
      </div>
    </RowShell>
  );
}

function RegistrationRow({
  item,
  index,
  open,
  onToggle,
  tracking,
  busy,
  onReview,
}: {
  item: AdminRegistration;
  index: number;
  open: boolean;
  onToggle: () => void;
  tracking: boolean;
  busy: boolean;
  onReview: () => void;
}) {
  return (
    <RowShell
      index={index}
      open={open}
      isNew={tracking && !item.reviewed_at}
      title={`${item.participant_name} (age ${item.participant_age})`}
      subtitle={`Guardian: ${item.guardian_name}`}
      tags={[item.program]}
      createdAt={item.created_at}
      onToggle={onToggle}
    >
      {item.notes ? <p className="admin-message">{item.notes}</p> : null}
      <dl className="admin-details">
        <Detail label="Guardian">{item.guardian_name}</Detail>
        <Detail label="Email">
          <a href={`mailto:${item.guardian_email}`}>
            <Mail aria-hidden="true" />
            {item.guardian_email}
          </a>
        </Detail>
        <Detail label="Phone">
          {item.guardian_phone ? (
            <a href={`tel:${item.guardian_phone}`}>
              <Phone aria-hidden="true" />
              {item.guardian_phone}
            </a>
          ) : null}
        </Detail>
        <Detail label="Program">{item.program}</Detail>
        <Detail label="Preferred session">{item.preferred_session}</Detail>
        <Detail label="Received">{format(new Date(item.created_at), "PPPp")}</Detail>
      </dl>
      <div className="admin-row__actions">
        <Button asChild size="sm" variant="secondary">
          <a
            href={`mailto:${item.guardian_email}?subject=${encodeURIComponent("Your Uzo Muta STEM registration request")}`}
          >
            <Mail aria-hidden="true" />
            Reply by email
          </a>
        </Button>
        {tracking ? (
          <ReviewButton reviewed={Boolean(item.reviewed_at)} busy={busy} onClick={onReview} />
        ) : null}
      </div>
    </RowShell>
  );
}
