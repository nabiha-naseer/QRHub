"use client";

interface QRFormData {
  website: string;

  email: string;
  emailSubject: string;
  emailMessage: string;

  phone: string;

  wifiSSID: string;
  wifiPassword: string;
  wifiEncryption: string;

  smsPhone: string;
  smsMessage: string;

  whatsappPhone: string;
  whatsappMessage: string;

  vcardName: string;
  vcardPhone: string;
  vcardEmail: string;
  vcardCompany: string;

  pdfUrl: string;

  imageUrl: string;

  eventName: string;
  eventLocation: string;
  eventDate: string;
  eventTime: string;
}

interface Props {
  type: string;
  value: string;
  setValue: (value: string) => void;
  formData: QRFormData;
  setFormData: React.Dispatch<
    React.SetStateAction<QRFormData>
  >;
}

export default function QRForm({
  type,
  formData,
  setFormData,
}: Props) {
  function updateField(
    field: keyof QRFormData,
    value: string
  ) {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  const inputClass =
    "w-full rounded-xl border px-4 py-3 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10";

  const labelClass =
    "mb-2 block font-medium";

  const fieldClass =
    "space-y-2";

  /*
   * WEBSITE
   */

  if (type === "WEBSITE") {
    return (
      <div className={fieldClass}>
        <label className={labelClass}>
          Website URL
        </label>

        <input
          type="url"
          value={formData.website}
          placeholder="https://example.com"
          onChange={(e) =>
            updateField(
              "website",
              e.target.value
            )
          }
          className={inputClass}
        />

        <p className="text-sm text-muted-foreground">
          Enter the website URL you want the QR code to open.
        </p>
      </div>
    );
  }

  /*
   * EMAIL
   */

  if (type === "EMAIL") {
    return (
      <div className="space-y-4">
        <div>
          <label className={labelClass}>
            Email Address
          </label>

          <input
            type="email"
            value={formData.email}
            placeholder="name@example.com"
            onChange={(e) =>
              updateField(
                "email",
                e.target.value
              )
            }
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>
            Subject
          </label>

          <input
            type="text"
            value={formData.emailSubject}
            placeholder="Email subject"
            onChange={(e) =>
              updateField(
                "emailSubject",
                e.target.value
              )
            }
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>
            Message
          </label>

          <textarea
            value={formData.emailMessage}
            placeholder="Write your message..."
            onChange={(e) =>
              updateField(
                "emailMessage",
                e.target.value
              )
            }
            rows={4}
            className={inputClass}
          />
        </div>

        <p className="text-sm text-muted-foreground">
          Scanning this QR code will open the user&apos;s email
          application with these details.
        </p>
      </div>
    );
  }

  /*
   * PHONE
   */

  if (type === "PHONE") {
    return (
      <div className={fieldClass}>
        <label className={labelClass}>
          Phone Number
        </label>

        <input
          type="tel"
          value={formData.phone}
          placeholder="+92 300 1234567"
          onChange={(e) =>
            updateField(
              "phone",
              e.target.value
            )
          }
          className={inputClass}
        />

        <p className="text-sm text-muted-foreground">
          Scanning the QR code will allow the user to call
          this number.
        </p>
      </div>
    );
  }

  /*
   * WIFI
   */

  if (type === "WIFI") {
    return (
      <div className="space-y-4">
        <div>
          <label className={labelClass}>
            WiFi Network Name
          </label>

          <input
            type="text"
            value={formData.wifiSSID}
            placeholder="My WiFi"
            onChange={(e) =>
              updateField(
                "wifiSSID",
                e.target.value
              )
            }
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>
            WiFi Password
          </label>

          <input
            type="password"
            value={formData.wifiPassword}
            placeholder="WiFi password"
            onChange={(e) =>
              updateField(
                "wifiPassword",
                e.target.value
              )
            }
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>
            Security
          </label>

          <select
            value={formData.wifiEncryption}
            onChange={(e) =>
              updateField(
                "wifiEncryption",
                e.target.value
              )
            }
            className={inputClass}
          >
            <option value="WPA">
              WPA / WPA2 / WPA3
            </option>

            <option value="WEP">
              WEP
            </option>

            <option value="nopass">
              No Password
            </option>
          </select>
        </div>

        <p className="text-sm text-muted-foreground">
          Users can scan the QR code to connect to the WiFi
          network.
        </p>
      </div>
    );
  }

  /*
   * SMS
   */

  if (type === "SMS") {
    return (
      <div className="space-y-4">
        <div>
          <label className={labelClass}>
            Phone Number
          </label>

          <input
            type="tel"
            value={formData.smsPhone}
            placeholder="+92 300 1234567"
            onChange={(e) =>
              updateField(
                "smsPhone",
                e.target.value
              )
            }
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>
            Message
          </label>

          <textarea
            value={formData.smsMessage}
            placeholder="Write your SMS message..."
            onChange={(e) =>
              updateField(
                "smsMessage",
                e.target.value
              )
            }
            rows={4}
            className={inputClass}
          />
        </div>
      </div>
    );
  }

  /*
   * WHATSAPP
   */

  if (type === "WHATSAPP") {
    return (
      <div className="space-y-4">
        <div>
          <label className={labelClass}>
            WhatsApp Number
          </label>

          <input
            type="tel"
            value={formData.whatsappPhone}
            placeholder="+92 300 1234567"
            onChange={(e) =>
              updateField(
                "whatsappPhone",
                e.target.value
              )
            }
            className={inputClass}
          />

          <p className="mt-2 text-sm text-muted-foreground">
            Include the country code.
          </p>
        </div>

        <div>
          <label className={labelClass}>
            Message
          </label>

          <textarea
            value={formData.whatsappMessage}
            placeholder="Hello! I would like to..."
            onChange={(e) =>
              updateField(
                "whatsappMessage",
                e.target.value
              )
            }
            rows={4}
            className={inputClass}
          />
        </div>
      </div>
    );
  }

  /*
   * VCARD
   */

  if (type === "VCARD") {
    return (
      <div className="space-y-4">
        <div>
          <label className={labelClass}>
            Full Name
          </label>

          <input
            type="text"
            value={formData.vcardName}
            placeholder="John Doe"
            onChange={(e) =>
              updateField(
                "vcardName",
                e.target.value
              )
            }
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>
            Phone Number
          </label>

          <input
            type="tel"
            value={formData.vcardPhone}
            placeholder="+92 300 1234567"
            onChange={(e) =>
              updateField(
                "vcardPhone",
                e.target.value
              )
            }
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>
            Email Address
          </label>

          <input
            type="email"
            value={formData.vcardEmail}
            placeholder="john@example.com"
            onChange={(e) =>
              updateField(
                "vcardEmail",
                e.target.value
              )
            }
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>
            Company
          </label>

          <input
            type="text"
            value={formData.vcardCompany}
            placeholder="Company name"
            onChange={(e) =>
              updateField(
                "vcardCompany",
                e.target.value
              )
            }
            className={inputClass}
          />
        </div>
      </div>
    );
  }

  /*
   * PDF
   */

  if (type === "PDF") {
    return (
      <div className={fieldClass}>
        <label className={labelClass}>
          PDF URL
        </label>

        <input
          type="url"
          value={formData.pdfUrl}
          placeholder="https://example.com/file.pdf"
          onChange={(e) =>
            updateField(
              "pdfUrl",
              e.target.value
            )
          }
          className={inputClass}
        />

        <p className="text-sm text-muted-foreground">
          Enter a publicly accessible PDF URL.
        </p>
      </div>
    );
  }

  /*
   * IMAGE
   */

  if (type === "IMAGE") {
    return (
      <div className={fieldClass}>
        <label className={labelClass}>
          Image URL
        </label>

        <input
          type="url"
          value={formData.imageUrl}
          placeholder="https://example.com/image.jpg"
          onChange={(e) =>
            updateField(
              "imageUrl",
              e.target.value
            )
          }
          className={inputClass}
        />

        <p className="text-sm text-muted-foreground">
          Enter a publicly accessible image URL.
        </p>
      </div>
    );
  }

  /*
   * EVENT
   */

  if (type === "EVENT") {
    return (
      <div className="space-y-4">
        <div>
          <label className={labelClass}>
            Event Name
          </label>

          <input
            type="text"
            value={formData.eventName}
            placeholder="My Event"
            onChange={(e) =>
              updateField(
                "eventName",
                e.target.value
              )
            }
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>
            Location
          </label>

          <input
            type="text"
            value={formData.eventLocation}
            placeholder="Event location"
            onChange={(e) =>
              updateField(
                "eventLocation",
                e.target.value
              )
            }
            className={inputClass}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>
              Date
            </label>

            <input
              type="date"
              value={formData.eventDate}
              onChange={(e) =>
                updateField(
                  "eventDate",
                  e.target.value
                )
              }
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>
              Time
            </label>

            <input
              type="time"
              value={formData.eventTime}
              onChange={(e) =>
                updateField(
                  "eventTime",
                  e.target.value
                )
              }
              className={inputClass}
            />
          </div>
        </div>
      </div>
    );
  }

  return null;
}