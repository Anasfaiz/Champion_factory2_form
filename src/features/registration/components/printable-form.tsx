/* eslint-disable @next/next/no-img-element -- plain images are already loaded when the PDF is made */
import type { ReactNode } from "react";
import { event, organiser } from "@/config/event";
import { formatLongDate } from "@/lib/date";
import { genders, occupations, paymentMethods, sports, type Option } from "../options";
import styles from "./printable-form.module.css";

type FieldProps = { label: string; span: number; required?: boolean };

const Field = ({ label, span, required, children }: FieldProps & { children: ReactNode }) => (
  <div style={{ gridColumn: `span ${span}` }}>
    <p className={styles.label}>
      {label}
      {required && <span className={styles.star}> *</span>}
    </p>
    {children}
  </div>
);

const Line = (props: FieldProps) => (
  <Field {...props}>
    <div className={styles.box} />
  </Field>
);

/** One cell per digit. A gap between groups: [2, 2, 4] is a date. */
const Digits = ({ groups, ...props }: FieldProps & { groups: number[] }) => (
  <Field {...props}>
    <div className={styles.groups}>
      {groups.map((size, index) => (
        <div key={index} className={`${styles.box} ${styles.cells}`} style={{ flexGrow: size }}>
          {Array.from({ length: size }, (_, cell) => (
            <i key={cell} />
          ))}
        </div>
      ))}
    </div>
  </Field>
);

const Ticks = ({ options, ...props }: FieldProps & { options: Option[] }) => (
  <Field {...props}>
    <div className={styles.groups}>
      {options.map((option) => (
        <div key={option.value} className={`${styles.box} ${styles.tick}`}>
          <i />
          {option.label}
        </div>
      ))}
    </div>
  </Field>
);

const Section = ({ title, mark, children }: { title: string; mark: ReactNode; children: ReactNode }) => (
  <section>
    <div className={styles.heading}>
      <h2>{title}</h2>
      <span className={styles.gold} />
      <span className={styles.olive} />
      <div className={styles.mark}>{mark}</div>
      <img src="/images/patterns/pen-line.svg" alt="" className={styles.penLine} />
    </div>
    {children}
  </section>
);

const Mark = ({ name }: { name: string }) => <img src={`/images/patterns/mark-${name}.svg`} alt="" />;

/** The single-page blank A4 form, in the same design as the online form. */
export const PrintableForm = () => (
  <div className={styles.page}>
    <header className={styles.company}>
      <img src="/images/brand/ars-kreed-logo.png" alt="ARS Kreed" />
      <p>
        <strong>{organiser.name}</strong>
        <br />
        {organiser.address}
        <br />
        {organiser.phone} | {organiser.website}
      </p>
    </header>

    <div>
      <div className={styles.event}>
        <img src="/images/patterns/doodles.svg" alt="" className={styles.doodles} />
        <img src="/images/patterns/runner.png" alt="" className={styles.runner} />
        <p className={styles.name}>
          {event.name} <span>{event.edition}</span>
        </p>
        <p>{event.venue}</p>
        <p className={styles.dates}>
          {formatLongDate(event.dates.start)} to {formatLongDate(event.dates.end)}
        </p>
      </div>
      <div className={styles.title}>
        <h1>Player Registration Form</h1>
        <span className={styles.gold} />
        <span className={styles.black} />
        <p>
          S. No. <span />
        </p>
      </div>
    </div>

    <Section title="Personal Information" mark={<Mark name="play" />}>
      <div className={styles.withPhoto}>
        <div className={styles.grid}>
          <Line label="Student name" span={12} required />
          <Digits label="Date of birth (DD MM YYYY)" span={6} groups={[2, 2, 4]} required />
          <Ticks label="Gender" span={6} options={genders} required />
          <Digits label="Aadhaar card number" span={12} groups={[4, 4, 4]} required />
        </div>
        <div className={`${styles.box} ${styles.photo}`}>Paste passport size photo</div>
      </div>
      <div className={styles.grid}>
        <Digits label="Contact number" span={6} groups={[10]} required />
        <Digits label="WhatsApp" span={6} groups={[10]} />
        <Line label="Email ID" span={6} />
        <Line label="Name of school / club" span={6} />
        <Line label="School / club address" span={12} />
      </div>
    </Section>

    <Section title="Parents / Guardian Details" mark={<Mark name="trophy" />}>
      <div className={styles.grid}>
        <Line label="Father's / guardian's name" span={6} required />
        <Digits label="Guardian's contact" span={6} groups={[10]} required />
        <Ticks label="Occupation" span={12} options={occupations} />
        <Line label="Full address" span={12} required />
        <Line label="Email ID" span={5} />
        <Line label="Landmark" span={4} />
        <Digits label="PIN code" span={3} groups={[6]} />
      </div>
    </Section>

    <Section
      title="Sport and Payment"
      mark={
        <p className={styles.fee}>
          Registration fee
          <span>
            <img src="/images/patterns/pen-ring.svg" alt="" />₹{event.feeInr}
          </span>
        </p>
      }
    >
      <div className={styles.grid}>
        <Ticks label="Sport" span={6} options={sports} required />
        <Ticks label="Payment option" span={6} options={paymentMethods} required />
        <Line label="Date (filled by staff)" span={6} />
        <Line label="Time slot (filled by staff)" span={6} />
      </div>
    </Section>

    <div className={styles.signatures}>
      <p>Player&apos;s signature</p>
      <p>Parent&apos;s / guardian&apos;s signature</p>
      <p>Date</p>
    </div>
  </div>
);
