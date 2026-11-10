import { FormEvent, ReactNode, useMemo, useState } from "react";

type IconName =
  | "home"
  | "search"
  | "heart"
  | "route"
  | "clock"
  | "pin"
  | "users"
  | "book"
  | "logout"
  | "menu"
  | "arrow"
  | "plus"
  | "edit"
  | "trash"
  | "check"
  | "close"
  | "eye"
  | "bus"
  | "calendar"
  | "shield"
  | "info";

const iconPaths: Record<IconName, ReactNode> = {
  home: (
    <>
      <path d="m3 11 9-8 9 8" />
      <path d="M5 10v10h14V10M9 20v-6h6v6" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </>
  ),
  heart: (
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5a5.5 5.5 0 0 0 1-8.9Z" />
  ),
  route: (
    <>
      <circle cx="6" cy="19" r="2" />
      <circle cx="18" cy="5" r="2" />
      <path d="M8 19h3a3 3 0 0 0 3-3v-3a3 3 0 0 1 3-3h1M6 17V5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  pin: (
    <>
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2" />
    </>
  ),
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.8M16 3.2a4 4 0 0 1 0 7.6" />
    </>
  ),
  book: (
    <>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5Z" />
      <path d="M4 5.5v14" />
    </>
  ),
  logout: (
    <>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
    </>
  ),
  menu: (
    <>
      <path d="M4 6h16M4 12h16M4 18h16" />
    </>
  ),
  arrow: (
    <>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </>
  ),
  plus: (
    <>
      <path d="M12 5v14M5 12h14" />
    </>
  ),
  edit: (
    <>
      <path d="m14 4 6 6L8 22H2v-6Z" />
      <path d="m12 6 6 6" />
    </>
  ),
  trash: (
    <>
      <path d="M3 6h18M8 6V3h8v3M6 6l1 15h10l1-15M10 11v5M14 11v5" />
    </>
  ),
  check: <path d="m5 12 4 4L19 6" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  eye: (
    <>
      <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" />
      <circle cx="12" cy="12" r="2.5" />
    </>
  ),
  bus: (
    <>
      <rect x="4" y="3" width="16" height="16" rx="3" />
      <path d="M4 11h16M8 7h8M7 19v2M17 19v2" />
      <circle cx="8" cy="15" r="1" />
      <circle cx="16" cy="15" r="1" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
    </>
  ),
  shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />,
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v6M12 7h.01" />
    </>
  ),
};

function Icon({
  name,
  size = 20,
  className = "",
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {iconPaths[name]}
    </svg>
  );
}

type RouteItem = {
  id: number;
  name: string;
  origin: string;
  destination: string;
  times: string[];
  duration: string;
  stops: string[];
  active: boolean;
  color: string;
};
const initialRoutes: RouteItem[] = [
  {
    id: 1,
    name: "Ruta Norte — Calle 100",
    origin: "Portal Norte",
    destination: "Sede Principal",
    times: ["06:20", "07:10", "08:00"],
    duration: "45 min aprox.",
    stops: ["Portal Norte", "Calle 100", "Héroes", "Sede Principal"],
    active: true,
    color: "#2563EB",
  },
  {
    id: 2,
    name: "Ruta Occidente — Calle 80",
    origin: "Portal 80",
    destination: "Sede Principal",
    times: ["06:10", "07:00", "07:50"],
    duration: "52 min aprox.",
    stops: ["Portal 80", "Av. Boyacá", "Calle 72", "Sede Principal"],
    active: true,
    color: "#0891B2",
  },
  {
    id: 3,
    name: "Ruta Centro — Museo Nacional",
    origin: "Museo Nacional",
    destination: "Sede Principal",
    times: ["06:40", "07:30", "08:20"],
    duration: "30 min aprox.",
    stops: ["Museo Nacional", "Calle 45", "Universidad Nacional", "Sede Principal"],
    active: true,
    color: "#059669",
  },
  {
    id: 4,
    name: "Ruta Sur — Portal Tunal",
    origin: "Portal Tunal",
    destination: "Sede Principal",
    times: ["05:50", "06:40", "07:30"],
    duration: "65 min aprox.",
    stops: ["Portal Tunal", "Restrepo", "Av. El Dorado", "Sede Principal"],
    active: false,
    color: "#7C3AED",
  },
];

type Page =
  | "login"
  | "register"
  | "forgot"
  | "dashboard"
  | "search"
  | "results"
  | "detail"
  | "favorites"
  | "admin"
  | "routes"
  | "schedules"
  | "access"
  | "users"
  | "project";
type Toast = { text: string; kind: "success" | "info" };

function Button({
  children,
  onClick,
  type = "button",
  variant = "primary",
  icon,
  disabled = false,
  className = "",
}: {
  children: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: "primary" | "secondary" | "ghost" | "danger";
  icon?: IconName;
  disabled?: boolean;
  className?: string;
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`btn btn-${variant} ${className}`}
    >
      {icon && <Icon name={icon} size={18} />}
      <span>{children}</span>
    </button>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
  children,
}: {
  label: string;
  value?: string;
  onChange?: (v: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
  children?: ReactNode;
}) {
  return (
    <label className="field">
      <span>
        {label}
        {required && <b> *</b>}
      </span>
      {children || (
        <input
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          placeholder={placeholder}
          type={type}
          required={required}
        />
      )}
    </label>
  );
}

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="logo">
      <span className="logo-mark">
        <Icon name="bus" size={24} />
      </span>
      {!compact && (
        <span>
          <strong>MoviCampus</strong>
          <small>Movilidad universitaria</small>
        </span>
      )}
    </div>
  );
}

function Auth({
  page,
  go,
  login,
}: {
  page: Page;
  go: (p: Page) => void;
  login: (role: "student" | "admin") => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.includes("@") || (page !== "forgot" && pass.length < 6))
      return setError("Revisa el correo y usa una contraseña de mínimo 6 caracteres.");
    if (page === "register" && (!name.trim() || pass !== confirm))
      return setError("Completa tu nombre y verifica que las contraseñas coincidan.");
    if (page === "forgot")
      return setError("Te enviamos instrucciones de recuperación. Revisa tu correo de ejemplo.");
    login(email.toLowerCase().includes("admin") ? "admin" : "student");
  };
  return (
    <main className="auth-shell">
      <section className="auth-brand">
        <div className="auth-brand-inner">
          <Logo />
          <div className="auth-copy">
            <span className="eyebrow light">MVP académico · Bogotá</span>
            <h1>
              Tu camino al campus, <em>más claro.</em>
            </h1>
            <p>
              Consulta alternativas de movilidad, organiza tus horarios y guarda las rutas que más
              utilizas desde un solo lugar.
            </p>
            <div className="auth-feature">
              <span>
                <Icon name="route" />
              </span>
              <div>
                <strong>Alternativas en un vistazo</strong>
                <p>Compara recorridos y horarios de ejemplo.</p>
              </div>
            </div>
            <div className="auth-feature">
              <span>
                <Icon name="heart" />
              </span>
              <div>
                <strong>Todo a tu alcance</strong>
                <p>Guarda tus opciones preferidas para consultarlas después.</p>
              </div>
            </div>
          </div>
          <p className="auth-disclaimer">
            Propuesta académica para la Corporación Universitaria Iberoamericana. No representa un
            servicio institucional activo.
          </p>
        </div>
      </section>
      <section className="auth-form-wrap">
        <div className="auth-form">
          <div className="mobile-logo">
            <Logo />
          </div>
          <span className="eyebrow">
            {page === "register"
              ? "Crea tu cuenta"
              : page === "forgot"
                ? "Recupera el acceso"
                : "Bienvenido de nuevo"}
          </span>
          <h2>
            {page === "register"
              ? "Únete a MoviCampus"
              : page === "forgot"
                ? "Recuperar contraseña"
                : "Inicia sesión"}
          </h2>
          <p>
            {page === "register"
              ? "Regístrate con tus datos para explorar la plataforma."
              : page === "forgot"
                ? "Ingresa tu correo y te enviaremos instrucciones."
                : "Ingresa tus datos para continuar a tu espacio."}
          </p>
          <form onSubmit={submit}>
            {page === "register" && (
              <Field
                label="Nombre completo"
                value={name}
                onChange={setName}
                placeholder="Ej. Laura Rodríguez"
                required
              />
            )}
            <Field
              label="Correo electrónico"
              value={email}
              onChange={setEmail}
              placeholder="nombre@correo.com"
              type="email"
              required
            />
            {page !== "forgot" && (
              <Field
                label="Contraseña"
                value={pass}
                onChange={setPass}
                placeholder="Mínimo 6 caracteres"
                type="password"
                required
              />
            )}
            {page === "register" && (
              <Field
                label="Confirmar contraseña"
                value={confirm}
                onChange={setConfirm}
                placeholder="Repite tu contraseña"
                type="password"
                required
              />
            )}
            {page === "login" && (
              <button type="button" className="text-link forgot" onClick={() => go("forgot")}>
                ¿Olvidaste tu contraseña?
              </button>
            )}
            {error && (
              <div className={`form-message ${error.startsWith("Te enviamos") ? "success" : ""}`}>
                <Icon name={error.startsWith("Te enviamos") ? "check" : "info"} size={17} />
                {error}
              </div>
            )}
            <Button type="submit" className="full">
              {page === "register"
                ? "Crear cuenta"
                : page === "forgot"
                  ? "Enviar instrucciones"
                  : "Ingresar"}
            </Button>
          </form>
          {page === "login" && (
            <div className="demo-access">
              <span>Acceso rápido a la demo</span>
              <div>
                <Button variant="secondary" onClick={() => login("student")}>
                  Estudiante
                </Button>
                <Button variant="secondary" onClick={() => login("admin")}>
                  Administrador
                </Button>
              </div>
              <small>También puedes usar estudiante@demo.com o admin@demo.com</small>
            </div>
          )}
          <p className="auth-switch">
            {page === "register"
              ? "¿Ya tienes una cuenta?"
              : page === "forgot"
                ? "¿Recordaste tu contraseña?"
                : "¿Aún no tienes cuenta?"}{" "}
            <button
              onClick={() => go(page === "login" ? "register" : "login")}
              className="text-link"
            >
              {page === "login" ? "Regístrate" : "Volver a ingresar"}
            </button>
          </p>
        </div>
      </section>
    </main>
  );
}

function Layout({
  role,
  page,
  go,
  logout,
  children,
}: {
  role: "student" | "admin";
  page: Page;
  go: (p: Page) => void;
  logout: () => void;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const studentNav: { p: Page; label: string; icon: IconName }[] = [
    { p: "dashboard", label: "Inicio", icon: "home" },
    { p: "search", label: "Buscar rutas", icon: "search" },
    { p: "favorites", label: "Mis favoritos", icon: "heart" },
    { p: "project", label: "Experiencia MVP", icon: "book" },
  ];
  const adminNav: { p: Page; label: string; icon: IconName }[] = [
    { p: "admin", label: "Resumen", icon: "home" },
    { p: "routes", label: "Rutas", icon: "route" },
    { p: "schedules", label: "Horarios", icon: "clock" },
    { p: "access", label: "Puntos de acceso", icon: "pin" },
    { p: "users", label: "Usuarios", icon: "users" },
    { p: "project", label: "Experiencia MVP", icon: "book" },
  ];
  const nav = role === "student" ? studentNav : adminNav;
  const navigate = (p: Page) => {
    go(p);
    setOpen(false);
  };
  return (
    <div className="app-shell">
      <aside className={`sidebar ${open ? "open" : ""}`}>
        <div className="sidebar-head">
          <Logo />
          <button className="mobile-close" onClick={() => setOpen(false)} aria-label="Cerrar menú">
            <Icon name="close" />
          </button>
        </div>
        <div className="role-chip">
          <Icon name={role === "admin" ? "shield" : "users"} size={16} />
          {role === "admin" ? "Espacio administrativo" : "Espacio estudiante"}
        </div>
        <nav>
          {nav.map((item) => (
            <button
              key={item.p}
              className={
                page === item.p || (item.p === "search" && ["results", "detail"].includes(page))
                  ? "active"
                  : ""
              }
              onClick={() => navigate(item.p)}
            >
              <Icon name={item.icon} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="user-mini">
            <span>{role === "admin" ? "AM" : "LR"}</span>
            <div>
              <strong>{role === "admin" ? "Andrea Méndez" : "Laura Rodríguez"}</strong>
              <small>{role === "admin" ? "Administradora" : "Estudiante"}</small>
            </div>
          </div>
          <button onClick={logout} className="logout" aria-label="Cerrar sesión">
            <Icon name="logout" />
          </button>
        </div>
      </aside>
      {open && <button className="scrim" onClick={() => setOpen(false)} aria-label="Cerrar menú" />}
      <div className="main-wrap">
        <header className="topbar">
          <button className="menu-button" onClick={() => setOpen(true)} aria-label="Abrir menú">
            <Icon name="menu" />
          </button>
          <div className="topbar-title">
            <strong>
              {role === "admin" ? "Centro de administración" : "Movilidad universitaria"}
            </strong>
            <span>Datos de demostración</span>
          </div>
          <div className="demo-badge">
            <span /> Entorno académico
          </div>
        </header>
        <main className="content">{children}</main>
      </div>
    </div>
  );
}

function SearchBox({
  onSearch,
  compact = false,
}: {
  onSearch: (q: { origin: string; destination: string; time: string }) => void;
  compact?: boolean;
}) {
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("Sede Principal");
  const [time, setTime] = useState("07:00");
  const [error, setError] = useState("");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!origin || !destination) return setError("Selecciona un origen y un destino.");
    setError("");
    onSearch({ origin, destination, time });
  };
  return (
    <form className={`route-search ${compact ? "compact" : ""}`} onSubmit={submit}>
      <Field label="¿Desde dónde sales?">
        <select value={origin} onChange={(e) => setOrigin(e.target.value)}>
          <option value="">Selecciona un origen</option>
          <option>Portal Norte</option>
          <option>Portal 80</option>
          <option>Museo Nacional</option>
          <option>Portal Tunal</option>
          <option>Sin resultados</option>
        </select>
      </Field>
      <span className="search-line" />
      <Field label="¿A dónde vas?">
        <select value={destination} onChange={(e) => setDestination(e.target.value)}>
          <option>Sede Principal</option>
          <option>Sede Centro</option>
        </select>
      </Field>
      <Field label="Hora aproximada">
        <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
      </Field>
      <Button type="submit" icon="search">
        Buscar ruta
      </Button>
      {error && <div className="inline-error">{error}</div>}
    </form>
  );
}

function StudentDashboard({
  go,
  search,
  favorites,
}: {
  go: (p: Page) => void;
  search: (q: any) => void;
  favorites: number[];
}) {
  return (
    <div>
      <div className="welcome-row">
        <div>
          <span className="eyebrow">Martes, 28 de mayo</span>
          <h1>Hola, Laura. ¿A dónde vas hoy?</h1>
          <p>Encuentra una alternativa de movilidad para llegar al campus.</p>
        </div>
        <div className="weather-card">
          <Icon name="clock" />
          <div>
            <strong>7:24 a. m.</strong>
            <span>Hora local · Bogotá</span>
          </div>
        </div>
      </div>
      <section className="search-hero">
        <div className="section-kicker">
          <Icon name="route" size={18} /> Planea tu recorrido
        </div>
        <SearchBox compact onSearch={search} />
        <div className="example-note">
          <Icon name="info" size={15} /> Los recorridos y horarios mostrados son ficticios y se usan
          únicamente para esta demostración académica.
        </div>
      </section>
      <div className="section-heading">
        <div>
          <h2>Accesos rápidos</h2>
          <p>Lo que necesitas, a un clic.</p>
        </div>
      </div>
      <div className="quick-grid">
        <button onClick={() => go("search")}>
          <span className="quick-icon blue">
            <Icon name="search" />
          </span>
          <div>
            <strong>Buscar una ruta</strong>
            <small>Consulta opciones de recorrido</small>
          </div>
          <Icon name="arrow" size={18} />
        </button>
        <button onClick={() => go("favorites")}>
          <span className="quick-icon green">
            <Icon name="heart" />
          </span>
          <div>
            <strong>Mis favoritos</strong>
            <small>
              {favorites.length} {favorites.length === 1 ? "ruta guardada" : "rutas guardadas"}
            </small>
          </div>
          <Icon name="arrow" size={18} />
        </button>
        <button onClick={() => go("project")}>
          <span className="quick-icon cyan">
            <Icon name="book" />
          </span>
          <div>
            <strong>Conoce el proyecto</strong>
            <small>Flujo y experiencia del MVP</small>
          </div>
          <Icon name="arrow" size={18} />
        </button>
      </div>
      <div className="section-heading">
        <div>
          <h2>Consultadas recientemente</h2>
          <p>Opciones de ejemplo vistas en la plataforma.</p>
        </div>
        <button className="text-link" onClick={() => go("search")}>
          Ver todas
        </button>
      </div>
      <div className="recent-grid">
        {initialRoutes.slice(0, 2).map((r) => (
          <RouteCard
            key={r.id}
            route={r}
            onDetail={() => go("detail")}
            favorite={favorites.includes(r.id)}
          />
        ))}
      </div>
    </div>
  );
}

function RouteCard({
  route,
  onDetail,
  favorite = false,
}: {
  route: RouteItem;
  onDetail: () => void;
  favorite?: boolean;
}) {
  return (
    <article className="route-card">
      <div className="route-card-top">
        <span className="route-symbol" style={{ background: route.color }}>
          <Icon name="bus" />
        </span>
        <div>
          <span className="sample-tag">EJEMPLO</span>
          <h3>{route.name}</h3>
          <p>
            <Icon name="clock" size={15} />
            {route.duration}
          </p>
        </div>
        {favorite && <Icon name="heart" className="heart-fill" />}
      </div>
      <div className="mini-path">
        <span />
        <div>
          <strong>{route.origin}</strong>
          <small>Origen</small>
        </div>
        <span />
        <div>
          <strong>{route.destination}</strong>
          <small>Destino</small>
        </div>
      </div>
      <div className="times">
        {route.times.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
      <Button variant="secondary" onClick={onDetail}>
        Ver detalles <Icon name="arrow" size={16} />
      </Button>
    </article>
  );
}

function SearchPage({ search }: { search: (q: any) => void }) {
  return (
    <div className="narrow-page">
      <div className="page-head">
        <span className="eyebrow">Consulta de movilidad</span>
        <h1>Busca tu próxima ruta</h1>
        <p>
          Selecciona el punto de partida, destino y hora aproximada. Los resultados son ejemplos
          para validar la experiencia.
        </p>
      </div>
      <div className="form-card">
        <div className="form-card-head">
          <span>
            <Icon name="search" />
          </span>
          <div>
            <h2>¿Cómo quieres llegar?</h2>
            <p>Completa los datos de tu recorrido.</p>
          </div>
        </div>
        <SearchBox onSearch={search} />
      </div>
      <div className="tip-card">
        <Icon name="info" />
        <div>
          <strong>Consejo para la demostración</strong>
          <p>
            Selecciona “Sin resultados” como origen para conocer el estado alternativo de búsqueda.
          </p>
        </div>
      </div>
    </div>
  );
}

function ResultsPage({
  routes,
  query,
  go,
  setSelected,
}: {
  routes: RouteItem[];
  query: any;
  go: (p: Page) => void;
  setSelected: (id: number) => void;
}) {
  const noResults = query?.origin === "Sin resultados";
  return (
    <div>
      <button className="back-link" onClick={() => go("search")}>
        <Icon name="arrow" size={17} /> Modificar búsqueda
      </button>
      <div className="page-head results-head">
        <span className="eyebrow">Resultados de ejemplo</span>
        <h1>
          {noResults
            ? "No encontramos alternativas"
            : `${routes.filter((r) => r.active).length} alternativas disponibles`}
        </h1>
        <p>
          {query?.origin || "Origen seleccionado"} → {query?.destination || "Sede Principal"} ·
          Cerca de las {query?.time || "07:00"}
        </p>
      </div>
      {noResults ? (
        <div className="empty-state">
          <span>
            <Icon name="search" size={35} />
          </span>
          <h2>No hay resultados para esta búsqueda</h2>
          <p>
            Intenta cambiar el origen, el destino o la hora para consultar otras opciones de
            demostración.
          </p>
          <Button onClick={() => go("search")}>Modificar búsqueda</Button>
        </div>
      ) : (
        <div className="results-layout">
          <div className="results-list">
            {routes
              .filter((r) => r.active)
              .map((r) => (
                <RouteCard
                  key={r.id}
                  route={r}
                  onDetail={() => {
                    setSelected(r.id);
                    go("detail");
                  }}
                />
              ))}
          </div>
          <aside className="results-side">
            <div className="map-placeholder">
              <div className="map-grid" />
              <span className="map-pin one">
                <Icon name="pin" />
              </span>
              <span className="map-pin two">
                <Icon name="pin" />
              </span>
              <span className="map-pin three">
                <Icon name="pin" />
              </span>
              <div>
                <Icon name="route" />
                <strong>Vista esquemática</strong>
                <small>Sin geolocalización en tiempo real</small>
              </div>
            </div>
            <div className="sample-warning">
              <Icon name="info" />
              <p>
                <strong>Información demostrativa</strong>Estas rutas no corresponden a servicios
                reales de la universidad.
              </p>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

function DetailPage({
  route,
  go,
  favorite,
  toggle,
}: {
  route: RouteItem;
  go: (p: Page) => void;
  favorite: boolean;
  toggle: () => void;
}) {
  return (
    <div>
      <button className="back-link" onClick={() => go("results")}>
        <Icon name="arrow" size={17} /> Volver a resultados
      </button>
      <div className="detail-hero">
        <div className="detail-title">
          <span className="route-symbol large" style={{ background: route.color }}>
            <Icon name="bus" size={28} />
          </span>
          <div>
            <span className="sample-tag">RUTA DE EJEMPLO</span>
            <h1>{route.name}</h1>
            <p>
              <Icon name="clock" size={17} /> Duración estimada: {route.duration}
            </p>
          </div>
        </div>
        <Button variant={favorite ? "secondary" : "primary"} icon="heart" onClick={toggle}>
          {favorite ? "Quitar de favoritos" : "Guardar en favoritos"}
        </Button>
      </div>
      <div className="detail-grid">
        <section className="detail-card">
          <div className="card-title">
            <span>
              <Icon name="route" />
            </span>
            <div>
              <h2>Recorrido</h2>
              <p>Puntos de referencia del trayecto.</p>
            </div>
          </div>
          <div className="timeline">
            {route.stops.map((stop, i) => (
              <div key={stop} className={i === 0 || i === route.stops.length - 1 ? "major" : ""}>
                <span>{i === 0 ? "A" : i === route.stops.length - 1 ? "B" : i}</span>
                <div>
                  <strong>{stop}</strong>
                  <small>
                    {i === 0
                      ? "Punto de origen"
                      : i === route.stops.length - 1
                        ? "Destino final"
                        : "Punto de acceso intermedio"}
                  </small>
                </div>
              </div>
            ))}
          </div>
        </section>
        <aside>
          <section className="detail-card">
            <div className="card-title">
              <span>
                <Icon name="clock" />
              </span>
              <div>
                <h2>Horarios de salida</h2>
                <p>Jornada mañana · ejemplo</p>
              </div>
            </div>
            <div className="schedule-list">
              {route.times.map((t, i) => (
                <div key={t}>
                  <strong>{t}</strong>
                  <span>{i === 0 ? "Primera salida" : `Salida ${i + 1}`}</span>
                  <b>Disponible</b>
                </div>
              ))}
            </div>
          </section>
          <section className="access-note">
            <Icon name="pin" />
            <div>
              <strong>Recomendación de acceso</strong>
              <p>
                Llega 10 minutos antes al punto indicado. Confirma siempre la información con los
                canales oficiales.
              </p>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}

function FavoritesPage({
  routes,
  favorites,
  go,
  setSelected,
  remove,
}: {
  routes: RouteItem[];
  favorites: number[];
  go: (p: Page) => void;
  setSelected: (n: number) => void;
  remove: (n: number) => void;
}) {
  const saved = routes.filter((r) => favorites.includes(r.id));
  return (
    <div>
      <div className="page-head">
        <span className="eyebrow">Tu selección</span>
        <h1>Rutas favoritas</h1>
        <p>Consulta rápidamente las alternativas que guardaste.</p>
      </div>
      {saved.length ? (
        <div className="favorite-list">
          {saved.map((r) => (
            <div className="favorite-row" key={r.id}>
              <span className="route-symbol" style={{ background: r.color }}>
                <Icon name="bus" />
              </span>
              <div className="favorite-main">
                <span className="sample-tag">EJEMPLO</span>
                <h3>{r.name}</h3>
                <p>
                  {r.origin} → {r.destination}
                </p>
              </div>
              <div className="favorite-time">
                <Icon name="clock" />
                <div>
                  <strong>{r.times[0]}</strong>
                  <small>Próxima salida</small>
                </div>
              </div>
              <div className="row-actions">
                <Button
                  variant="secondary"
                  icon="eye"
                  onClick={() => {
                    setSelected(r.id);
                    go("detail");
                  }}
                >
                  Consultar
                </Button>
                <button
                  className="icon-button danger"
                  onClick={() => remove(r.id)}
                  aria-label="Eliminar favorito"
                >
                  <Icon name="trash" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <span>
            <Icon name="heart" size={35} />
          </span>
          <h2>Aún no tienes rutas favoritas</h2>
          <p>Explora las alternativas de ejemplo y guarda las que quieras consultar después.</p>
          <Button onClick={() => go("search")}>Buscar rutas</Button>
        </div>
      )}
    </div>
  );
}

const adminSections: Record<
  string,
  { title: string; subtitle: string; icon: IconName; columns: string[] }
> = {
  routes: {
    title: "Gestión de rutas",
    subtitle: "Crea, edita y administra recorridos de demostración.",
    icon: "route",
    columns: ["Ruta", "Origen / destino", "Horario inicial", "Estado", "Acciones"],
  },
  schedules: {
    title: "Gestión de horarios",
    subtitle: "Organiza franjas y salidas asociadas a cada ruta.",
    icon: "clock",
    columns: ["Horario", "Ruta asociada", "Días", "Estado", "Acciones"],
  },
  access: {
    title: "Puntos de acceso",
    subtitle: "Registra y actualiza puntos de encuentro de ejemplo.",
    icon: "pin",
    columns: ["Punto", "Referencia", "Rutas", "Estado", "Acciones"],
  },
  users: {
    title: "Gestión de usuarios",
    subtitle: "Consulta perfiles y administra accesos básicos.",
    icon: "users",
    columns: ["Usuario", "Correo", "Rol", "Estado", "Acciones"],
  },
};

function AdminDashboard({ go }: { go: (p: Page) => void }) {
  const cards = [
    {
      n: "04",
      label: "Rutas registradas",
      note: "3 activas",
      icon: "route" as IconName,
      page: "routes" as Page,
      cls: "blue",
    },
    {
      n: "12",
      label: "Horarios creados",
      note: "Jornada mañana",
      icon: "clock" as IconName,
      page: "schedules" as Page,
      cls: "cyan",
    },
    {
      n: "09",
      label: "Puntos de acceso",
      note: "Todos visibles",
      icon: "pin" as IconName,
      page: "access" as Page,
      cls: "green",
    },
    {
      n: "128",
      label: "Usuarios de ejemplo",
      note: "6 nuevos este mes",
      icon: "users" as IconName,
      page: "users" as Page,
      cls: "violet",
    },
  ];
  return (
    <div>
      <div className="welcome-row admin-welcome">
        <div>
          <span className="eyebrow">Panel de control</span>
          <h1>Buenos días, Andrea.</h1>
          <p>Este es el resumen operativo del prototipo MoviCampus.</p>
        </div>
        <Button icon="plus" onClick={() => go("routes")}>
          Nueva ruta
        </Button>
      </div>
      <div className="admin-stats">
        {cards.map((c) => (
          <button key={c.label} onClick={() => go(c.page)}>
            <span className={`stat-icon ${c.cls}`}>
              <Icon name={c.icon} />
            </span>
            <div>
              <strong>{c.n}</strong>
              <p>{c.label}</p>
              <small>{c.note}</small>
            </div>
            <Icon name="arrow" size={17} />
          </button>
        ))}
      </div>
      <div className="admin-grid">
        <section className="panel">
          <div className="panel-head">
            <div>
              <h2>Rutas recientes</h2>
              <p>Últimos registros del entorno de ejemplo.</p>
            </div>
            <button className="text-link" onClick={() => go("routes")}>
              Gestionar
            </button>
          </div>
          <div className="activity-list">
            {initialRoutes.slice(0, 3).map((r) => (
              <div key={r.id}>
                <span className="route-symbol small" style={{ background: r.color }}>
                  <Icon name="bus" size={17} />
                </span>
                <div>
                  <strong>{r.name}</strong>
                  <small>
                    {r.origin} → {r.destination}
                  </small>
                </div>
                <span className={`status ${r.active ? "active" : ""}`}>
                  {r.active ? "Activa" : "Inactiva"}
                </span>
              </div>
            ))}
          </div>
        </section>
        <section className="panel">
          <div className="panel-head">
            <div>
              <h2>Actividad del sistema</h2>
              <p>Resumen de acciones simuladas.</p>
            </div>
          </div>
          <div className="audit-list">
            <div>
              <span>
                <Icon name="plus" />
              </span>
              <p>
                <strong>Ruta de ejemplo creada</strong>
                <small>Hace 25 minutos · Andrea M.</small>
              </p>
            </div>
            <div>
              <span>
                <Icon name="edit" />
              </span>
              <p>
                <strong>Horario actualizado</strong>
                <small>Hace 2 horas · Carlos P.</small>
              </p>
            </div>
            <div>
              <span>
                <Icon name="users" />
              </span>
              <p>
                <strong>Nuevo usuario registrado</strong>
                <small>Ayer, 4:32 p. m.</small>
              </p>
            </div>
          </div>
        </section>
      </div>
      <div className="admin-note">
        <Icon name="shield" />
        <div>
          <strong>Entorno seguro de demostración</strong>
          <p>
            Los cambios se mantienen durante esta sesión y no alteran sistemas ni información
            institucional.
          </p>
        </div>
      </div>
    </div>
  );
}

type AdminRow = { id: number; name: string; detail: string; extra: string; active: boolean };
const baseAdminRows: Record<string, AdminRow[]> = {
  schedules: [
    {
      id: 1,
      name: "06:20 — 08:00",
      detail: "Ruta Norte — Calle 100",
      extra: "Lun a vie",
      active: true,
    },
    {
      id: 2,
      name: "06:10 — 07:50",
      detail: "Ruta Occidente — Calle 80",
      extra: "Lun a sáb",
      active: true,
    },
    {
      id: 3,
      name: "06:40 — 08:20",
      detail: "Ruta Centro — Museo Nacional",
      extra: "Lun a vie",
      active: true,
    },
  ],
  access: [
    {
      id: 1,
      name: "Portal Norte",
      detail: "Acceso peatonal costado oriental",
      extra: "1 ruta",
      active: true,
    },
    {
      id: 2,
      name: "Héroes",
      detail: "Bahía sobre Autopista Norte",
      extra: "2 rutas",
      active: true,
    },
    { id: 3, name: "Museo Nacional", detail: "Entrada carrera 7", extra: "1 ruta", active: true },
  ],
  users: [
    { id: 1, name: "Laura Rodríguez", detail: "laura@demo.com", extra: "Estudiante", active: true },
    { id: 2, name: "Carlos Pérez", detail: "carlos@demo.com", extra: "Editor", active: true },
    { id: 3, name: "María Torres", detail: "maria@demo.com", extra: "Estudiante", active: false },
  ],
};

function AdminManagement({
  type,
  routes,
  setRoutes,
  notify,
}: {
  type: "routes" | "schedules" | "access" | "users";
  routes: RouteItem[];
  setRoutes: (r: RouteItem[]) => void;
  notify: (s: string) => void;
}) {
  const config = adminSections[type];
  const [rows, setRows] = useState<AdminRow[]>(baseAdminRows[type] || []);
  const [filter, setFilter] = useState("");
  const [modal, setModal] = useState<{ mode: "create" | "edit" | "view"; id?: number } | null>(
    null,
  );
  const routeRows: AdminRow[] = routes.map((r) => ({
    id: r.id,
    name: r.name,
    detail: `${r.origin} → ${r.destination}`,
    extra: r.times[0],
    active: r.active,
  }));
  const current = type === "routes" ? routeRows : rows;
  const visible = current.filter((r) =>
    `${r.name} ${r.detail}`.toLowerCase().includes(filter.toLowerCase()),
  );
  const toggle = (id: number) => {
    if (type === "routes")
      setRoutes(routes.map((r) => (r.id === id ? { ...r, active: !r.active } : r)));
    else setRows(rows.map((r) => (r.id === id ? { ...r, active: !r.active } : r)));
    notify("Estado actualizado correctamente.");
  };
  const save = (name: string, detail: string, extra: string) => {
    if (modal?.mode === "edit" && modal.id) {
      if (type === "routes")
        setRoutes(
          routes.map((r) =>
            r.id === modal.id
              ? {
                  ...r,
                  name,
                  origin: detail || r.origin,
                  times: [extra || r.times[0], ...r.times.slice(1)],
                }
              : r,
          ),
        );
      else setRows(rows.map((r) => (r.id === modal.id ? { ...r, name, detail, extra } : r)));
      notify("Registro actualizado correctamente.");
    } else {
      if (type === "routes")
        setRoutes([
          ...routes,
          {
            id: Date.now(),
            name,
            origin: detail || "Origen de ejemplo",
            destination: "Sede Principal",
            times: [extra || "07:00"],
            duration: "40 min aprox.",
            stops: [detail || "Origen", "Sede Principal"],
            active: true,
            color: "#2563EB",
          },
        ]);
      else setRows([...rows, { id: Date.now(), name, detail, extra, active: true }]);
      notify("Registro creado correctamente.");
    }
    setModal(null);
  };
  const selected = current.find((r) => r.id === modal?.id);
  return (
    <div>
      <div className="management-head">
        <div>
          <span className="eyebrow">Administración</span>
          <h1>{config.title}</h1>
          <p>{config.subtitle}</p>
        </div>
        <Button icon="plus" onClick={() => setModal({ mode: "create" })}>
          Crear{" "}
          {type === "users"
            ? "usuario"
            : type === "access"
              ? "punto"
              : type === "schedules"
                ? "horario"
                : "ruta"}
        </Button>
      </div>
      <div className="table-card">
        <div className="table-tools">
          <div className="table-search">
            <Icon name="search" />
            <input
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Buscar en los registros..."
            />
          </div>
          <span>{visible.length} registros</span>
        </div>
        <div className="responsive-table">
          <table>
            <thead>
              <tr>
                {config.columns.map((c) => (
                  <th key={c}>{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visible.map((row) => (
                <tr key={row.id}>
                  <td>
                    <div className="table-primary">
                      <span>
                        <Icon name={config.icon} />
                      </span>
                      <strong>{row.name}</strong>
                    </div>
                  </td>
                  <td>{row.detail}</td>
                  <td>{row.extra}</td>
                  <td>
                    <button
                      className={`status ${row.active ? "active" : ""}`}
                      onClick={() => toggle(row.id)}
                    >
                      <i />
                      {row.active ? "Activo" : "Inactivo"}
                    </button>
                  </td>
                  <td>
                    <div className="table-actions">
                      <button
                        onClick={() => setModal({ mode: "view", id: row.id })}
                        aria-label="Ver"
                      >
                        <Icon name="eye" />
                      </button>
                      <button
                        onClick={() => setModal({ mode: "edit", id: row.id })}
                        aria-label="Editar"
                      >
                        <Icon name="edit" />
                      </button>
                      <button onClick={() => toggle(row.id)} aria-label="Desactivar">
                        <Icon name="trash" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!visible.length && (
          <div className="table-empty">
            <Icon name="search" />
            <p>No hay registros que coincidan con la búsqueda.</p>
          </div>
        )}
      </div>
      {modal && (
        <RecordModal
          type={type}
          mode={modal.mode}
          initial={selected}
          onClose={() => setModal(null)}
          onSave={save}
        />
      )}
    </div>
  );
}

function RecordModal({
  type,
  mode,
  initial,
  onClose,
  onSave,
}: {
  type: string;
  mode: "create" | "edit" | "view";
  initial?: AdminRow;
  onClose: () => void;
  onSave: (a: string, b: string, c: string) => void;
}) {
  const [name, setName] = useState(initial?.name || "");
  const [detail, setDetail] = useState(initial?.detail || "");
  const [extra, setExtra] = useState(initial?.extra || "");
  const [error, setError] = useState("");
  const labels =
    type === "routes"
      ? ["Nombre de la ruta", "Punto de origen", "Primer horario"]
      : type === "schedules"
        ? ["Franja horaria", "Ruta asociada", "Días de operación"]
        : type === "access"
          ? ["Nombre del punto", "Referencia de acceso", "Rutas asociadas"]
          : ["Nombre completo", "Correo electrónico", "Rol"];
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !detail.trim()) return setError("Completa los campos obligatorios.");
    onSave(name, detail, extra);
  };
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal">
        <div className="modal-head">
          <div>
            <span className="eyebrow">
              {mode === "view" ? "Consulta" : mode === "edit" ? "Edición" : "Nuevo registro"}
            </span>
            <h2>
              {mode === "view"
                ? "Detalle del registro"
                : mode === "edit"
                  ? "Modificar registro"
                  : "Crear registro"}
            </h2>
          </div>
          <button onClick={onClose}>
            <Icon name="close" />
          </button>
        </div>
        <form onSubmit={submit}>
          <Field label={labels[0]} value={name} onChange={setName} required />
          <Field label={labels[1]} value={detail} onChange={setDetail} required />
          <Field label={labels[2]} value={extra} onChange={setExtra} />
          {error && (
            <div className="form-message">
              <Icon name="info" size={17} />
              {error}
            </div>
          )}
          <div className="modal-actions">
            <Button variant="ghost" onClick={onClose}>
              {mode === "view" ? "Cerrar" : "Cancelar"}
            </Button>
            {mode !== "view" && (
              <Button type="submit">
                {mode === "edit" ? "Guardar cambios" : "Crear registro"}
              </Button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

function ProjectPage({ role }: { role: "student" | "admin" }) {
  const studentFlow = [
    "Ingreso",
    "Panel principal",
    "Búsqueda",
    "Resultados",
    "Detalle",
    "Favoritos",
  ];
  const adminFlow = ["Ingreso", "Resumen", "Gestión", "Formulario", "Confirmación"];
  const flow = role === "student" ? studentFlow : adminFlow;
  return (
    <div>
      <div className="page-head">
        <span className="eyebrow">Diseño de experiencia</span>
        <h1>Así funciona MoviCampus</h1>
        <p>
          Una vista del flujo de usuario y el recorrido de experiencia planteados para este MVP
          académico.
        </p>
      </div>
      <section className="journey-section">
        <div className="panel-head">
          <div>
            <h2>User Flow · {role === "student" ? "Estudiante" : "Administración"}</h2>
            <p>Secuencia principal disponible en la demostración.</p>
          </div>
          <span className="sample-tag">FLUJO INTERACTIVO</span>
        </div>
        <div className="user-flow">
          {flow.map((s, i) => (
            <div key={s}>
              <span>{i + 1}</span>
              <strong>{s}</strong>
              {i < flow.length - 1 && <Icon name="arrow" />}
            </div>
          ))}
        </div>
      </section>
      <section className="journey-section">
        <div className="panel-head">
          <div>
            <h2>Customer Journey Map</h2>
            <p>Etapas, necesidades y oportunidades del estudiante.</p>
          </div>
        </div>
        <div className="journey-table">
          <div className="journey-row header">
            <b>Etapa</b>
            <b>Antes de salir</b>
            <b>Exploración</b>
            <b>Decisión</b>
            <b>Llegada</b>
          </div>
          <div className="journey-row">
            <strong>Acción</strong>
            <span>Planea su horario</span>
            <span>Busca alternativas</span>
            <span>Compara y guarda</span>
            <span>Consulta el acceso</span>
          </div>
          <div className="journey-row">
            <strong>Necesidad</strong>
            <span>Información clara</span>
            <span>Opciones relevantes</span>
            <span>Confianza para elegir</span>
            <span>Orientación sencilla</span>
          </div>
          <div className="journey-row emotion">
            <strong>Emoción</strong>
            <span>Expectativa</span>
            <span>Curiosidad</span>
            <span>Tranquilidad</span>
            <span>Seguridad</span>
          </div>
          <div className="journey-row">
            <strong>Oportunidad</strong>
            <span>Horarios visibles</span>
            <span>Filtros simples</span>
            <span>Favoritos</span>
            <span>Puntos detallados</span>
          </div>
        </div>
      </section>
      <section className="principles">
        <div>
          <span>
            <Icon name="eye" />
          </span>
          <h3>Claridad</h3>
          <p>Información priorizada y fácil de escanear.</p>
        </div>
        <div>
          <span>
            <Icon name="route" />
          </span>
          <h3>Continuidad</h3>
          <p>Un recorrido conectado de principio a fin.</p>
        </div>
        <div>
          <span>
            <Icon name="shield" />
          </span>
          <h3>Confianza</h3>
          <p>Datos ficticios identificados y contexto transparente.</p>
        </div>
      </section>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState<Page>("login");
  const [role, setRole] = useState<"student" | "admin">("student");
  const [routes, setRoutes] = useState(initialRoutes);
  const [favorites, setFavorites] = useState<number[]>([2]);
  const [selectedId, setSelectedId] = useState(1);
  const [query, setQuery] = useState<any>(null);
  const [toast, setToast] = useState<Toast | null>(null);
  const selected = useMemo(
    () => routes.find((r) => r.id === selectedId) || routes[0],
    [routes, selectedId],
  );
  const notify = (text: string, kind: Toast["kind"] = "success") => {
    setToast({ text, kind });
    window.setTimeout(() => setToast(null), 3000);
  };
  const login = (r: "student" | "admin") => {
    setRole(r);
    setPage(r === "admin" ? "admin" : "dashboard");
    notify(
      `Sesión de demostración iniciada como ${r === "admin" ? "administrador" : "estudiante"}.`,
      "info",
    );
  };
  const go = (p: Page) => setPage(p);
  const search = (q: any) => {
    setQuery(q);
    setPage("results");
  };
  const toggleFavorite = (id: number) => {
    const exists = favorites.includes(id);
    setFavorites(exists ? favorites.filter((x) => x !== id) : [...favorites, id]);
    notify(exists ? "Ruta eliminada de favoritos." : "Ruta guardada en favoritos.");
  };

  if (["login", "register", "forgot"].includes(page))
    return <Auth page={page} go={go} login={login} />;
  let screen: ReactNode;
  if (page === "dashboard")
    screen = <StudentDashboard go={go} search={search} favorites={favorites} />;
  else if (page === "search") screen = <SearchPage search={search} />;
  else if (page === "results")
    screen = <ResultsPage routes={routes} query={query} go={go} setSelected={setSelectedId} />;
  else if (page === "detail")
    screen = (
      <DetailPage
        route={selected}
        go={go}
        favorite={favorites.includes(selected.id)}
        toggle={() => toggleFavorite(selected.id)}
      />
    );
  else if (page === "favorites")
    screen = (
      <FavoritesPage
        routes={routes}
        favorites={favorites}
        go={go}
        setSelected={setSelectedId}
        remove={toggleFavorite}
      />
    );
  else if (page === "admin") screen = <AdminDashboard go={go} />;
  else if (["routes", "schedules", "access", "users"].includes(page))
    screen = (
      <AdminManagement
        type={page as "routes" | "schedules" | "access" | "users"}
        routes={routes}
        setRoutes={setRoutes}
        notify={notify}
      />
    );
  else screen = <ProjectPage role={role} />;
  return (
    <>
      <Layout role={role} page={page} go={go} logout={() => setPage("login")}>
        {screen}
      </Layout>
      {toast && (
        <div className={`toast ${toast.kind}`}>
          <Icon name={toast.kind === "success" ? "check" : "info"} />
          <span>{toast.text}</span>
        </div>
      )}
    </>
  );
}
