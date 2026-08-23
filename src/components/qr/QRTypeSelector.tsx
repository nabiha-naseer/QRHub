"use client";

interface Props {
  type: string;
  setType: (value: string) => void;
}

const types = [
  { value: "WEBSITE", label: "Website" },
  { value: "EMAIL", label: "Email" },
  { value: "PHONE", label: "Phone" },
  { value: "WIFI", label: "WiFi" },
  { value: "SMS", label: "SMS" },
  { value: "WHATSAPP", label: "WhatsApp" },
  { value: "VCARD", label: "vCard" },
  { value: "PDF", label: "PDF" },
  { value: "IMAGE", label: "Image" },
  { value: "EVENT", label: "Event" },
];

export default function QRTypeSelector({
  type,
  setType,
}: Props) {
  return (
    <div>
      <label className="mb-2 block font-medium">
        QR Type
      </label>

      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
        className="w-full rounded-xl border p-3"
      >
        {types.map((item) => (
          <option
            key={item.value}
            value={item.value}
          >
            {item.label}
          </option>
        ))}
      </select>
    </div>
  );
}