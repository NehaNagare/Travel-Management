import Booking from '../models/Booking.js'

// Create new booking
export const createBooking = async(req, res) => {
    const { tourName, fullname, guestSize, phone, bookingAt, totalAmount } = req.body;

    if (!tourName || !fullname || !guestSize || !phone || !bookingAt) {
        return res.status(400).json({
            success: false,
            message: "Please provide tourName, fullname, guestSize, phone and bookingAt."
        });
    }

    try {
        const savedBooking = await Booking.create({
            userId: req.user.id,
            userEmail: req.user.email,
            tourName,
            fullname,
            guestSize: Number(guestSize),
            phone,
            bookingAt: new Date(bookingAt),
            totalAmount: Number(totalAmount) || 0
        });

        res.status(200).json({ success: true, message: "Your tour is booked", data: savedBooking });
    } catch (err) {
        console.error("createBooking error:", err);
        res.status(500).json({ success: false, message: "Internal server error", error: err.message });
    }
}

//get single booking
export const getBooking = async(req, res) => {


        try {
            const booking = await Booking.find({
                userEmail: req.user.email
            })
            res.status(200).json({ success: true, message: "succesful", data: booking })

        } catch (err) {
            res.status(404).json({ success: false, message: "Not Found" })

        }
    }
    //get All booking
export const getAllBooking = async(req, res) => {


    try {
        const books = await Booking.find()
        res.status(200).json({ success: true, message: "succesful", data: books })

    } catch (err) {
        res.status(500).json({ success: false, message: "Internal server error" })

    }
}