import React, { useState, useRef } from "react";
import type { ChangeEvent } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

type PostTypeId = "event" | "recruit" | "notice";

interface PostType {
  id: PostTypeId;
  label: string;
  icon: string;
  color: string;
}

interface Contact {
  name: string;
  phone: string;
}

interface InputFieldProps {
  label: string;
  type?: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  required?: boolean;
  hint?: string;
}

interface TextareaFieldProps {
  label: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  required?: boolean;
}

interface DateFieldProps {
  label: string;
  value: string;
  onChange: (val: string) => void;
  required?: boolean;
}

interface ContactListProps {
  contacts: Contact[];
  onChange: (contacts: Contact[]) => void;
}

interface PosterUploadProps {
  label: string;
  value: File | null;
  onChange: (val: File | null) => void;
  logoValue?: File | null;
  onLogoChange?: (val: File | null) => void;
  showLogo: boolean;
}

interface EventFormState {
  title: string;
  description: string;
  eventDate: string;
  takedownDate: string;
  registerLink: string;
  igLink: string;
  logo: File | null;
  poster: File | null;
  contacts: Contact[];
}

interface RecruitFormState {
  title: string;
  description: string;
  deadline: string;
  registerLink: string;
  igLink: string;
  eventMonth: string;
  postStartTime: string;
  postEndTime: string;
  poster: File | null;
  contacts: Contact[];
}

interface NoticeFormState {
  title: string;
  description: string;
  igLink: string;
  postStartTime: string;
  postEndTime: string;
  poster: File | null;
  contacts: Contact[];
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const postTypes: PostType[] = [
  { id: "event", label: "Event Poster", icon: "🎉", color: "#FF6B35" },
  { id: "recruit", label: "招募 Post", icon: "📢", color: "#7B5EA7" },
  { id: "notice", label: "Notice Post", icon: "📌", color: "#2D9CDB" },
];

// ─── Shared Components ────────────────────────────────────────────────────────

const InputField: React.FC<InputFieldProps> = ({
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  required,
  hint,
}) => (
  <div style={styles.fieldGroup}>
    <label style={styles.label}>
      {label} {required && <span style={styles.required}>*</span>}
    </label>
    {hint && <p style={styles.hint}>{hint}</p>}
    <input
      type={type}
      value={value}
      onChange={(e: ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
      placeholder={placeholder}
      style={styles.input}
    />
  </div>
);

const TextareaField: React.FC<TextareaFieldProps> = ({
  label,
  value,
  onChange,
  placeholder,
  required,
}) => (
  <div style={styles.fieldGroup}>
    <label style={styles.label}>
      {label} {required && <span style={styles.required}>*</span>}
    </label>
    <textarea
      value={value}
      onChange={(e: ChangeEvent<HTMLTextAreaElement>) => onChange(e.target.value)}
      placeholder={placeholder}
      rows={4}
      style={{ ...styles.input, resize: "vertical", fontFamily: "inherit" }}
    />
  </div>
);

const DateField: React.FC<DateFieldProps> = ({ label, value, onChange, required }) => (
  <div style={styles.fieldGroup}>
    <label style={styles.label}>
      {label} {required && <span style={styles.required}>*</span>}
    </label>
    <input
      type="datetime-local"
      value={value}
      onChange={(e: ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
      style={styles.input}
    />
  </div>
);

const DateOnlyField: React.FC<DateFieldProps> = ({ label, value, onChange, required }) => (
  <div style={styles.fieldGroup}>
    <label style={styles.label}>
      {label} {required && <span style={styles.required}>*</span>}
    </label>
    <input
      type="date"
      value={value}
      onChange={(e: ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
      style={styles.input}
    />
  </div>
);

const ContactList: React.FC<ContactListProps> = ({ contacts, onChange }) => {
  const addContact = (): void =>
    onChange([...contacts, { name: "", phone: "" }]);

  const removeContact = (i: number): void =>
    onChange(contacts.filter((_, idx) => idx !== i));

  const updateContact = (i: number, field: keyof Contact, val: string): void => {
    const updated = contacts.map((c, idx) =>
      idx === i ? { ...c, [field]: val } : c
    );
    onChange(updated);
  };

  return (
    <div style={styles.fieldGroup}>
      <div style={styles.sectionHeader}>
        <label style={styles.label}>联络人资料</label>
        <button type="button" onClick={addContact} style={styles.addBtn}>
          + 添加联络人
        </button>
      </div>
      {contacts.map((c, i) => (
        <div key={i} style={styles.contactCard}>
          <div style={styles.contactRow}>
            <input
              type="text"
              placeholder="姓名"
              value={c.name}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                updateContact(i, "name", e.target.value)
              }
              style={{ ...styles.input, flex: 1 }}
            />
            <input
              type="tel"
              placeholder="电话号码"
              value={c.phone}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                updateContact(i, "phone", e.target.value)
              }
              style={{ ...styles.input, flex: 1 }}
            />
            <button
              type="button"
              onClick={() => removeContact(i)}
              style={styles.removeBtn}
            >
              ✕
            </button>
          </div>
        </div>
      ))}
      {contacts.length === 0 && (
        <p style={styles.emptyHint}>点击"添加联络人"来新增联络人资料</p>
      )}
    </div>
  );
};

const PosterUpload: React.FC<PosterUploadProps> = ({
  label,
  onChange,
  onLogoChange,
  showLogo,
}) => {
  const posterRef = useRef<HTMLInputElement>(null);
  const logoRef = useRef<HTMLInputElement>(null);
  const [posterPreview, setPosterPreview] = useState<string | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);

  const handleFile = (
    e: ChangeEvent<HTMLInputElement>,
    setter: (val: File | null) => void,
    previewSetter: (url: string | null) => void
  ): void => {
    const file = e.target.files?.[0] ?? null;
    if (!file) return;
    setter(file);
    previewSetter(URL.createObjectURL(file));
  };

  return (
    <div style={styles.fieldGroup}>
      <label style={styles.label}>
        {label} <span style={styles.required}>*</span>
      </label>
      <div
        style={styles.uploadZone}
        onClick={() => posterRef.current?.click()}
      >
        {posterPreview ? (
          <img src={posterPreview} alt="preview" style={styles.previewImg} />
        ) : (
          <div style={styles.uploadPlaceholder}>
            <span style={styles.uploadIcon}>🖼️</span>
            <span style={styles.uploadText}>点击上传 Poster</span>
            <span style={styles.uploadSub}>支持 JPG, PNG, GIF (最大 10MB)</span>
          </div>
        )}
        <input
          type="file"
          ref={posterRef}
          accept="image/*"
          onChange={(e) => handleFile(e, onChange, setPosterPreview)}
          style={{ display: "none" }}
        />
      </div>

      {showLogo && (
        <>
          <label style={{ ...styles.label, marginTop: 16 }}>Logo 上传</label>
          <div
            style={{ ...styles.uploadZone, height: 120 }}
            onClick={() => logoRef.current?.click()}
          >
            {logoPreview ? (
              <img
                src={logoPreview}
                alt="logo preview"
                style={{ maxHeight: 100, maxWidth: "100%", objectFit: "contain" }}
              />
            ) : (
              <div style={styles.uploadPlaceholder}>
                <span style={styles.uploadIcon}>🏷️</span>
                <span style={styles.uploadText}>点击上传 Logo</span>
              </div>
            )}
            <input
              type="file"
              ref={logoRef}
              accept="image/*"
              onChange={(e) =>
                handleFile(e, onLogoChange ?? (() => {}), setLogoPreview)
              }
              style={{ display: "none" }}
            />
          </div>
        </>
      )}
    </div>
  );
};

// ─── Form: Event ──────────────────────────────────────────────────────────────

const EventForm: React.FC = () => {
  const [form, setForm] = useState<EventFormState>({
    title: "",
    description: "",
    eventDate: "",
    takedownDate: "",
    registerLink: "",
    igLink: "",
    logo: null,
    poster: null,
    contacts: [],
  });

  const set =
    <K extends keyof EventFormState>(key: K) =>
    (val: EventFormState[K]): void =>
      setForm((f) => ({ ...f, [key]: val }));

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    alert("Event Poster 资料已提交！（Demo）");
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <InputField
        label="活动标题 Title"
        value={form.title}
        onChange={set("title")}
        placeholder="输入活动标题"
        required
      />
      <TextareaField
        label="活动描述 Description"
        value={form.description}
        onChange={set("description")}
        placeholder="输入活动详情..."
        required
      />
      <div style={styles.twoCol}>
        <DateField
          label="活动日期 Event Date"
          value={form.eventDate}
          onChange={set("eventDate")}
          required
        />
        <DateField
          label="下架日期"
          value={form.takedownDate}
          onChange={set("takedownDate")}
          required
        />
      </div>
      <div style={styles.twoCol}>
        <InputField
          label="报名链接 Register Link"
          value={form.registerLink}
          onChange={set("registerLink")}
          placeholder="https://..."
        />
        <InputField
          label="IG Link"
          value={form.igLink}
          onChange={set("igLink")}
          placeholder="https://instagram.com/..."
        />
      </div>
      <PosterUpload
        label="Poster 上传"
        value={form.poster}
        onChange={set("poster")}
        logoValue={form.logo}
        onLogoChange={set("logo")}
        showLogo={true}
      />
      <ContactList
        contacts={form.contacts}
        onChange={set("contacts")}
      />
      <button type="submit" style={styles.submitBtn}>
        🚀 提交 Event Poster
      </button>
    </form>
  );
};

// ─── Form: Recruit ────────────────────────────────────────────────────────────

const RecruitForm: React.FC = () => {
  const [form, setForm] = useState<RecruitFormState>({
    title: "",
    description: "",
    deadline: "",
    registerLink: "",
    igLink: "",
    eventMonth: "",
    postStartTime: "",
    postEndTime: "",
    poster: null,
    contacts: [],
  });

  const set =
    <K extends keyof RecruitFormState>(key: K) =>
    (val: RecruitFormState[K]): void =>
      setForm((f) => ({ ...f, [key]: val }));

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    alert("招募 Post 资料已提交！（Demo）");
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <InputField
        label="招募标题 Title"
        value={form.title}
        onChange={set("title")}
        placeholder="输入招募标题"
        required
      />
      <TextareaField
        label="招募描述 Description"
        value={form.description}
        onChange={set("description")}
        placeholder="输入招募详情..."
        required
      />
      <div style={styles.twoCol}>
        <DateOnlyField
          label="招募截至日期"
          value={form.deadline}
          onChange={set("deadline")}
          required
        />
        <InputField
          label="活动月份 Event Month"
          type="month"
          value={form.eventMonth}
          onChange={set("eventMonth")}
          required
        />
      </div>
      <div style={styles.twoCol}>
        <InputField
          label="报名链接 Register Link"
          value={form.registerLink}
          onChange={set("registerLink")}
          placeholder="https://..."
        />
        <InputField
          label="IG Link"
          value={form.igLink}
          onChange={set("igLink")}
          placeholder="https://instagram.com/..."
        />
      </div>
      <div style={styles.twoCol}>
        <DateField
          label="Poster 上架时间"
          value={form.postStartTime}
          onChange={set("postStartTime")}
          required
        />
        <DateField
          label="Poster 下架时间"
          value={form.postEndTime}
          onChange={set("postEndTime")}
          required
        />
      </div>
      <PosterUpload
        label="Poster 上传"
        value={form.poster}
        onChange={set("poster")}
        showLogo={false}
      />
      <ContactList
        contacts={form.contacts}
        onChange={set("contacts")}
      />
      <button type="submit" style={styles.submitBtn}>
        🚀 提交招募 Post
      </button>
    </form>
  );
};

// ─── Form: Notice ─────────────────────────────────────────────────────────────

const NoticeForm: React.FC = () => {
  const [form, setForm] = useState<NoticeFormState>({
    title: "",
    description: "",
    igLink: "",
    postStartTime: "",
    postEndTime: "",
    poster: null,
    contacts: [],
  });

  const set =
    <K extends keyof NoticeFormState>(key: K) =>
    (val: NoticeFormState[K]): void =>
      setForm((f) => ({ ...f, [key]: val }));

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    alert("Notice Post 资料已提交！（Demo）");
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <InputField
        label="通知标题 Title"
        value={form.title}
        onChange={set("title")}
        placeholder="输入通知标题"
        required
      />
      <TextareaField
        label="通知描述 Description"
        value={form.description}
        onChange={set("description")}
        placeholder="输入通知内容..."
        required
      />
      <InputField
        label="IG Link"
        value={form.igLink}
        onChange={set("igLink")}
        placeholder="https://instagram.com/..."
      />
      <div style={styles.twoCol}>
        <DateField
          label="上架时间"
          value={form.postStartTime}
          onChange={set("postStartTime")}
          required
        />
        <DateField
          label="下架时间"
          value={form.postEndTime}
          onChange={set("postEndTime")}
          required
        />
      </div>
      <PosterUpload
        label="Poster 上传"
        value={form.poster}
        onChange={set("poster")}
        showLogo={false}
      />
      <ContactList
        contacts={form.contacts}
        onChange={set("contacts")}
      />
      <button type="submit" style={styles.submitBtn}>
        🚀 提交 Notice Post
      </button>
    </form>
  );
};

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function PosterUploadPage(): React.ReactElement {
  const [activeType, setActiveType] = useState<PostTypeId>("event");
  const active = postTypes.find((t) => t.id === activeType)!;

  return (
    <div style={styles.page}>
      <div style={styles.bgDecor1} />
      <div style={styles.bgDecor2} />

      <div style={styles.container}>
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.headerBadge}>POSTER MANAGEMENT</div>
          <h1 style={styles.headerTitle}>上传 Poster 资料</h1>
          <p style={styles.headerSub}>选择类型并填写相关资料以完成上传</p>
        </div>

        {/* Type Selector */}
        <div style={styles.typeSelector}>
          {postTypes.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveType(t.id)}
              style={{
                ...styles.typeBtn,
                ...(activeType === t.id
                  ? {
                      ...styles.typeBtnActive,
                      background: t.color,
                      boxShadow: `0 8px 24px ${t.color}55`,
                    }
                  : {}),
              }}
            >
              <span style={styles.typeBtnIcon}>{t.icon}</span>
              <span style={styles.typeBtnLabel}>{t.label}</span>
            </button>
          ))}
        </div>

        {/* Form Card */}
        <div style={{ ...styles.card, borderTop: `4px solid ${active.color}` }}>
          <div style={styles.cardHeader}>
            <span
              style={{
                ...styles.cardBadge,
                background: `${active.color}22`,
                color: active.color,
              }}
            >
              {active.icon} {active.label}
            </span>
            <h2 style={styles.cardTitle}>
              {activeType === "event" && "填写活动资料"}
              {activeType === "recruit" && "填写招募资料"}
              {activeType === "notice" && "填写通知资料"}
            </h2>
          </div>

          {activeType === "event" && <EventForm key="event" />}
          {activeType === "recruit" && <RecruitForm key="recruit" />}
          {activeType === "notice" && <NoticeForm key="notice" />}
        </div>
      </div>
    </div>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    background: "#0F0F13",
    fontFamily: "'Outfit', 'Noto Sans SC', sans-serif",
    position: "relative",
    overflow: "hidden",
    padding: "40px 16px 80px",
  },
  bgDecor1: {
    position: "fixed",
    top: -200,
    right: -200,
    width: 600,
    height: 600,
    borderRadius: "50%",
    background: "radial-gradient(circle, #FF6B3522 0%, transparent 70%)",
    pointerEvents: "none",
  },
  bgDecor2: {
    position: "fixed",
    bottom: -200,
    left: -200,
    width: 500,
    height: 500,
    borderRadius: "50%",
    background: "radial-gradient(circle, #7B5EA722 0%, transparent 70%)",
    pointerEvents: "none",
  },
  container: {
    maxWidth: 760,
    margin: "0 auto",
    position: "relative",
    zIndex: 1,
  },
  header: {
    textAlign: "center",
    marginBottom: 40,
  },
  headerBadge: {
    display: "inline-block",
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: 3,
    color: "#FF6B35",
    border: "1px solid #FF6B3555",
    borderRadius: 4,
    padding: "4px 12px",
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: "clamp(28px, 5vw, 44px)",
    fontWeight: 800,
    color: "#FFFFFF",
    margin: "0 0 12px",
    letterSpacing: -1,
  },
  headerSub: {
    fontSize: 15,
    color: "#888",
    margin: 0,
  },
  typeSelector: {
    display: "flex",
    gap: 12,
    marginBottom: 32,
    flexWrap: "wrap",
    justifyContent: "center",
  },
  typeBtn: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 8,
    padding: "16px 28px",
    borderRadius: 16,
    border: "2px solid #2A2A35",
    background: "#1A1A22",
    color: "#888",
    cursor: "pointer",
    transition: "all 0.25s ease",
    flex: "1 1 160px",
    maxWidth: 200,
  },
  typeBtnActive: {
    color: "#fff",
    border: "2px solid transparent",
  },
  typeBtnIcon: { fontSize: 28 },
  typeBtnLabel: { fontSize: 13, fontWeight: 600, letterSpacing: 0.5 },
  card: {
    background: "#1A1A22",
    borderRadius: 24,
    padding: "clamp(20px, 4vw, 40px)",
    boxShadow: "0 20px 60px #00000055",
  },
  cardHeader: {
    marginBottom: 28,
  },
  cardBadge: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    fontSize: 12,
    fontWeight: 700,
    borderRadius: 8,
    padding: "4px 12px",
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: 700,
    color: "#fff",
    margin: 0,
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: 20,
  },
  twoCol: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: 16,
  },
  fieldGroup: {
    display: "flex",
    flexDirection: "column",
    gap: 6,
  },
  label: {
    fontSize: 13,
    fontWeight: 600,
    color: "#CCC",
    letterSpacing: 0.3,
  },
  required: { color: "#FF6B35" },
  hint: { fontSize: 12, color: "#666", margin: "0 0 4px" },
  input: {
    background: "#0F0F13",
    border: "2px solid #2A2A35",
    borderRadius: 10,
    padding: "11px 14px",
    fontSize: 14,
    color: "#fff",
    width: "100%",
    outline: "none",
    transition: "border-color 0.2s",
    boxSizing: "border-box",
    fontFamily: "inherit",
  },
  uploadZone: {
    background: "#0F0F13",
    border: "2px dashed #2A2A35",
    borderRadius: 12,
    minHeight: 160,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    transition: "border-color 0.2s",
    overflow: "hidden",
  },
  uploadPlaceholder: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 8,
    padding: 24,
  },
  uploadIcon: { fontSize: 36 },
  uploadText: { fontSize: 14, fontWeight: 600, color: "#AAA" },
  uploadSub: { fontSize: 12, color: "#555" },
  previewImg: {
    maxHeight: 200,
    maxWidth: "100%",
    objectFit: "contain",
    borderRadius: 8,
  },
  sectionHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 8,
  },
  addBtn: {
    background: "#2A2A35",
    border: "none",
    borderRadius: 8,
    padding: "6px 14px",
    fontSize: 13,
    fontWeight: 600,
    color: "#AAA",
    cursor: "pointer",
    transition: "background 0.2s",
  },
  contactCard: {
    background: "#0F0F13",
    border: "1px solid #2A2A35",
    borderRadius: 10,
    padding: 12,
  },
  contactRow: {
    display: "flex",
    gap: 10,
    alignItems: "center",
    flexWrap: "wrap",
  },
  removeBtn: {
    background: "#FF6B3522",
    border: "1px solid #FF6B3555",
    borderRadius: 8,
    color: "#FF6B35",
    cursor: "pointer",
    padding: "8px 12px",
    fontSize: 13,
    fontWeight: 700,
    flexShrink: 0,
  },
  emptyHint: {
    fontSize: 13,
    color: "#555",
    fontStyle: "italic",
    margin: "8px 0 0",
  },
  submitBtn: {
    background: "linear-gradient(135deg, #FF6B35, #E84393)",
    border: "none",
    borderRadius: 12,
    padding: "14px 32px",
    fontSize: 15,
    fontWeight: 700,
    color: "#fff",
    cursor: "pointer",
    marginTop: 8,
    transition: "opacity 0.2s, transform 0.15s",
    letterSpacing: 0.5,
  },
};