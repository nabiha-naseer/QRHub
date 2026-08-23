"use client";

interface Props {
  foreground: string;
  background: string;
  setForeground: (value: string) => void;
  setBackground: (value: string) => void;
}

export default function QRCustomization({
  foreground,
  background,
  setForeground,
  setBackground,
}: Props) {
  return (
    <div>

      <h3 className="mb-4 text-lg font-semibold">
        Customize Colors
      </h3>

      <div className="grid grid-cols-2 gap-6">

        <div>
          <label className="mb-2 block text-sm font-medium">
            Foreground
          </label>

          <input
            type="color"
            value={foreground}
            onChange={(e) => setForeground(e.target.value)}
            className="h-12 w-full cursor-pointer rounded-lg"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Background
          </label>

          <input
            type="color"
            value={background}
            onChange={(e) => setBackground(e.target.value)}
            className="h-12 w-full cursor-pointer rounded-lg"
          />
        </div>

      </div>

    </div>
  );
}