import { renderToBuffer } from "@react-pdf/renderer";
import { NextResponse } from "next/server";
import PitchDeckDocument from "@/components/pdf/PitchDeckDocument";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const buffer = await renderToBuffer(<PitchDeckDocument />);
    const uint8Array = new Uint8Array(buffer);

    return new NextResponse(uint8Array, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'attachment; filename="CodersHive-Pitch-Deck.pdf"',
        "Cache-Control": "no-cache, no-store, must-revalidate",
      },
    });
  } catch (error) {
    console.error("PDF generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate PDF" },
      { status: 500 }
    );
  }
}
