"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { profile } from "@/data/profile";
import { Magnetic } from "./Pointer";

const rules = {
  name: { label: "Name", ok: (v: string) => v.trim().length >= 2, err: "Enter your name." },
  email: {
    label: "Email",
    ok: (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
    err: "Enter an email like name@company.com.",
  },
  message: {
    label: "Message",
    ok: (v: string) => v.trim().length >= 10,
    err: "Write at least 10 characters.",
  },
};
type Field = keyof typeof rules;
const fields = Object.keys(rules) as Field[];
const empty = { name: "", email: "", message: "" };

export default function ContactForm() {
  const [values, setValues] = useState(empty);
  const [tried, setTried] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "mail">("idle");
  const valid = fields.filter((f) => rules[f].ok(values[f]));

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const botcheck = String(new FormData(e.currentTarget).get("botcheck") ?? "");
    setTried(true);
    if (valid.length < fields.length) return;

    const name = values.name.trim();
    const email = values.email.trim();
    const message = values.message.trim();
    const subject = `Portfolio message from ${name}`;
    setStatus("sending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: profile.web3formsAccessKey,
          name,
          email,
          message,
          reply_to: email,
          from_name: name,
          subject,
          botcheck,
        }),
      });
      if (!(await response.json()).success) throw new Error("rejected");
      setValues(empty);
      setTried(false);
      setStatus("sent");
    } catch {
      setStatus("mail");
      const body = `From: ${name} <${email}>\n\n${message}`;
      location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }
  }

  const connected = valid.length === fields.length || status === "sent";

  return (
    <div className="connect">
      <form onSubmit={submit} noValidate>
        <input type="checkbox" name="botcheck" hidden tabIndex={-1} aria-hidden="true" />
        {fields.map((f) => {
          const bad = tried && !rules[f].ok(values[f]);
          const props = {
            id: f,
            name: f,
            value: values[f],
            "aria-invalid": bad,
            "aria-describedby": bad ? `${f}-err` : undefined,
            onChange: (e: { target: { value: string } }) => {
              setValues({ ...values, [f]: e.target.value });
              setStatus("idle");
            },
          };
          return (
            <div key={f} className="field">
              <label htmlFor={f}>{rules[f].label}</label>
              {f === "message" ? (
                <textarea rows={4} {...props} />
              ) : (
                <input type={f === "email" ? "email" : "text"} autoComplete={f} {...props} />
              )}
              {bad && (
                <span className="err" id={`${f}-err`}>
                  {rules[f].err}
                </span>
              )}
            </div>
          );
        })}
        <Magnetic>
          <button className="solid" disabled={status === "sending"}>
            {status === "sending" ? "Sending" : "Send message"}
          </button>
        </Magnetic>
        <p role="status">
          {status === "sent" && "Message sent. I'll reply by email."}
          {status === "mail" &&
            "The form could not send it, so your email app should open with the message filled in."}
        </p>
      </form>

      <svg
        viewBox="0 0 420 440"
        className="link"
        role="img"
        aria-label={`${valid.length} of 3 fields ready`}
      >
        {fields.map((f, i) => {
          const y = 80 + i * 130;
          const d = `M14 ${y}C190 ${y} 170 220 330 220`;
          return (
            <g key={f} className={valid.includes(f) || status === "sent" ? "on" : ""}>
              <path d={d} />
              <path d={d} className="pulse" pathLength={1} />
              <circle cx="14" cy={y} r="9" />
            </g>
          );
        })}
        <g className={connected ? "core on" : "core"}>
          <circle cx="352" cy="220" r="54" />
          <circle cx="352" cy="220" r="22" />
          <text x="352" y="305">
            {connected ? "Connected" : "Rupam"}
          </text>
        </g>
      </svg>
    </div>
  );
}
