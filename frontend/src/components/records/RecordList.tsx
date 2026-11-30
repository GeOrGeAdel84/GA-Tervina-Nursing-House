"use client";

import { MedicalRecord } from '@/types/api';
import { t } from '@/lib/i18n/translate';

export default function RecordList({ records }: { records: MedicalRecord[] }) {
  return (
    <table>
      <thead>
        <tr>
          <th>{t("Patient ID")}</th>
          <th>{t("Doctor ID")}</th>
          <th>{t("Diagnosis")}</th>
          <th>{t("Prescription Notes")}</th>
          <th>{t("Visit Date")}</th>
        </tr>
      </thead>
      <tbody>
        {records.map((r) => (
          <tr key={r.id}>
            <td>{r.patient_id}</td>
            <td>{r.doctor_id}</td>
            <td>{r.diagnosis}</td>
            <td>{r.prescription_notes}</td>
            <td>{r.visit_date}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
} 