import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import QRCode from "qrcode";

export const generateBookingPDF = async (booking) => {
    try {
        // Create a new jsPDF document (A4 portrait)
        const doc = new jsPDF({
            orientation: "portrait",
            unit: "mm",
            format: "a4",
        });

        const pageWidth = doc.internal.pageSize.getWidth();
        const pageHeight = doc.internal.pageSize.getHeight();

        // Branding / Header
        doc.setFillColor(14, 165, 233); // Tailwind primary color (#0ea5e9)
        doc.rect(0, 0, pageWidth, 40, "F");

        doc.setTextColor(255, 255, 255);
        doc.setFontSize(24);
        doc.setFont("helvetica", "bold");
        doc.text("KUMARI HORIZON", 20, 22);

        doc.setFontSize(12);
        doc.setFont("helvetica", "normal");
        doc.text("Confirmed Booking E-Ticket", 20, 32);

        // Header right side (Logo placeholder or Date)
        doc.setFontSize(10);
        doc.text(`Generated: ${new Date().toLocaleDateString()}`, pageWidth - 20, 22, { align: "right" });

        // Reset text color for body
        doc.setTextColor(51, 65, 85); // Slate-700

        // Booking Status Banner
        doc.setFontSize(16);
        doc.setFont("helvetica", "bold");
        doc.text("Booking Status: CONFIRMED", 20, 55);

        // 1. Generate and draw QR Code
        const qrData = `Kumari Horizon Booking
ID: ${booking._id || booking.ticketNumber}
Item: ${booking.itemName}
Status: PAID`;
        
        try {
            const qrCodeDataUrl = await QRCode.toDataURL(qrData, {
                width: 150,
                margin: 1,
                color: {
                    dark: "#0f172a", // slate-900
                    light: "#ffffff"
                }
            });
            // Place QR code on the top right
            doc.addImage(qrCodeDataUrl, "PNG", pageWidth - 55, 45, 35, 35);
        } catch (qrErr) {
            console.error("Failed to generate QR Code for PDF", qrErr);
        }

        // 2. Primary Booking Details Table
        autoTable(doc, {
            startY: 65,
            head: [['Accommodation Details']],
            body: [
                ['Name:', booking.itemName || 'Kumari Horizon Destination'],
                ['Location:', booking.itemLocation || 'Kanniyakumari, TN'],
                ['Booking ID:', booking._id || booking.ticketNumber],
                ['Check In:', new Date(booking.checkIn).toLocaleDateString()],
                ['Check Out:', new Date(booking.checkOut).toLocaleDateString()],
                ['Guests:', `${booking.guests} People`],
                ['Rooms:', `${booking.rooms || 1} Room(s)`]
            ],
            theme: 'grid',
            headStyles: { fillColor: [14, 165, 233], textColor: 255, fontStyle: 'bold' },
            columnStyles: {
                0: { fontStyle: 'bold', cellWidth: 50 },
                1: { cellWidth: 'auto' }
            },
            styles: { fontSize: 11, cellPadding: 6 },
            margin: { left: 20, right: 60 } // Leave space for QR Code
        });

        // 3. Payment Details Table
        autoTable(doc, {
            startY: doc.lastAutoTable.finalY + 15,
            head: [['Payment Summary']],
            body: [
                ['Total Amount Paid:', `Rs. ${booking.totalPrice}`],
                ['Payment Method:', 'Razorpay'],
                ['Transaction ID:', booking.razorpayPaymentId || 'N/A'],
                ['Payment Date:', new Date(booking.updatedAt || booking.createdAt).toLocaleDateString()]
            ],
            theme: 'grid',
            headStyles: { fillColor: [16, 185, 129], textColor: 255, fontStyle: 'bold' }, // Emerald green
            columnStyles: {
                0: { fontStyle: 'bold', cellWidth: 50 },
                1: { cellWidth: 'auto' }
            },
            styles: { fontSize: 11, cellPadding: 6 },
            margin: { left: 20, right: 20 }
        });

        // 4. Important Information & T&C
        const termsY = doc.lastAutoTable.finalY + 20;
        doc.setFontSize(14);
        doc.setFont("helvetica", "bold");
        doc.setTextColor(15, 23, 42); // slate-900
        doc.text("Important Information", 20, termsY);

        doc.setFontSize(10);
        doc.setFont("helvetica", "normal");
        doc.setTextColor(100, 116, 139); // slate-500
        const terms = [
            "1. Please present this E-Ticket (printed or digital) and a valid Photo ID at the time of check-in.",
            "2. Standard check-in time is 12:00 PM and check-out is 11:00 AM.",
            "3. Early check-in or late check-out is subject to availability and may incur additional charges.",
            "4. For cancellations or modifications, please refer to our standard cancellation policy.",
            "5. Contact Support: +91 9876543210 or support@kumarihorizon.com for assistance."
        ];

        let currentY = termsY + 8;
        terms.forEach(term => {
            // Split text to wrap if it exceeds page width
            const lines = doc.splitTextToSize(term, pageWidth - 40);
            doc.text(lines, 20, currentY);
            currentY += lines.length * 5;
        });

        // Footer
        doc.setDrawColor(226, 232, 240); // slate-200
        doc.line(20, pageHeight - 20, pageWidth - 20, pageHeight - 20);
        
        doc.setFontSize(8);
        doc.setTextColor(148, 163, 184); // slate-400
        doc.text("Thank you for choosing Kumari Horizon for your stay in Kanyakumari.", pageWidth / 2, pageHeight - 12, { align: "center" });

        // Trigger Download
        doc.save(`Kumari_Horizon_Booking_${booking.ticketNumber || booking._id}.pdf`);
        return true;
    } catch (error) {
        console.error("Error generating PDF:", error);
        return false;
    }
};
