"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";

import { useMyQRCodes } from "@/hooks/useMyQRCodes";
import { useDeleteQR } from "@/hooks/useDeleteQR";

import QRCodeCard from "./QRCodeCard";
import DeleteQRDialog from "./DeleteQRDialog";
import EditQRModal from "./EditQRModal";

interface SelectedQR {
  id: string;
  title: string;
  destination: string;
  type: string;
  category: string;
  foregroundColor: string;
  backgroundColor: string;
  isActive: boolean;
}

interface QRCodeListItem {
  id: string;
  title: string;
  destination: string;
  type: string;
  category: string;
  foregroundColor: string;
  backgroundColor: string;
  qrImage?: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt?: string;
}

export default function MyQRCodes() {
  const {
    qrCodes,
    loading,
    reload,
  } = useMyQRCodes();

  const {
    deleteQR,
    isDeleting,
  } = useDeleteQR();

  const [search, setSearch] = useState("");

  const [selectedId, setSelectedId] =
    useState<string | null>(null);

  const [selectedQR, setSelectedQR] =
    useState<SelectedQR | null>(null);

  /*
   * =========================================
   * SEARCH QR CODES
   * =========================================
   */

  const filteredQRCodes = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return qrCodes;
    }

    return qrCodes.filter((qr) => {
      return (
        qr.title
          .toLowerCase()
          .includes(query) ||
        qr.destination
          .toLowerCase()
          .includes(query) ||
        qr.category
          .toLowerCase()
          .includes(query) ||
        qr.type
          .toLowerCase()
          .includes(query)
      );
    });
  }, [qrCodes, search]);

  /*
   * =========================================
   * DELETE QR CODE
   * =========================================
   */

  const handleDelete = async () => {
    if (!selectedId) {
      return;
    }

    try {
      await deleteQR(selectedId);

      setSelectedId(null);

      await reload();
    } catch (error) {
      console.error(
        "Failed to delete QR Code:",
        error
      );
    }
  };

  /*
   * =========================================
   * LOADING STATE
   * =========================================
   */

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <p className="text-muted-foreground">
          Loading QR Codes...
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-6">

        {/* =====================================
            HEADER
        ===================================== */}

        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">

          <div>
            <h1 className="text-3xl font-bold">
              My QR Codes
            </h1>

            <p className="mt-1 text-muted-foreground">
              Showing{" "}
              {filteredQRCodes.length} of{" "}
              {qrCodes.length} QR Codes
            </p>
          </div>

          {/* SEARCH */}

          <div className="relative w-full md:w-96">

            <Search
              className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground"
            />

            <input
              type="text"
              placeholder="Search QR Codes..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              className="w-full rounded-xl border bg-background py-3 pl-12 pr-4 outline-none transition focus:ring-2 focus:ring-primary"
            />

          </div>

        </div>

        {/* =====================================
            QR CODE LIST
        ===================================== */}

        {filteredQRCodes.length === 0 ? (
          <div className="rounded-2xl border border-dashed p-12 text-center">

            <h2 className="text-xl font-semibold">
              No QR Codes Found
            </h2>

            <p className="mt-2 text-muted-foreground">
              {search.trim()
                ? "Try another search term."
                : "Create your first QR code to see it here."}
            </p>

          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

            {filteredQRCodes.map((qr) => {

              /*
               * Prisma's generated QRCode type
               * does NOT contain isActive or
               * isDynamic.
               *
               * Therefore we must NOT access:
               *
               * qr.isActive
               * qr.isDynamic
               *
               * We provide the default active
               * state required by QRCodeCard.
               */

              const qrCardData: QRCodeListItem = {
                id: qr.id,

                title: qr.title,

                destination:
                  qr.destination,

                type: qr.type,

                category:
                  qr.category,

                foregroundColor:
                  qr.foregroundColor,

                backgroundColor:
                  qr.backgroundColor,

                qrImage:
                  qr.qrImage ?? null,

                /*
                 * Default to active because
                 * isActive is not part of the
                 * generated Prisma QRCode type.
                 */
                isActive: true,

                createdAt:
                  qr.createdAt,

                updatedAt:
                  qr.updatedAt,
              };

              return (
                <QRCodeCard
                  key={qr.id}
                  qr={qrCardData}
                  onDelete={(id) =>
                    setSelectedId(id)
                  }
                  onEdit={(selected) =>
                    setSelectedQR({
                      id: selected.id,

                      title:
                        selected.title,

                      destination:
                        selected.destination,

                      type:
                        selected.type,

                      category:
                        selected.category,

                      foregroundColor:
                        selected.foregroundColor,

                      backgroundColor:
                        selected.backgroundColor,

                      isActive:
                        selected.isActive,
                    })
                  }
                />
              );
            })}

          </div>
        )}

      </div>

      {/* =====================================
          DELETE DIALOG
      ===================================== */}

      <DeleteQRDialog
        open={selectedId !== null}
        onClose={() =>
          setSelectedId(null)
        }
        onConfirm={handleDelete}
        isDeleting={isDeleting}
      />

      {/* =====================================
          EDIT MODAL
      ===================================== */}

      <EditQRModal
        open={selectedQR !== null}
        qr={selectedQR}
        onClose={() =>
          setSelectedQR(null)
        }
        onUpdated={reload}
      />
    </>
  );
}