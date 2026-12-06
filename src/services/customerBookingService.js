
import api from "./api";

const getAvailability = async (courtId, date) => {
    const response = await api.get(
        "/reservations/customer/availability",
        {
            params: {
                courtId,
                date
            }
        }
    );

    return response.data;
};

const createReservation = async (reservationData) => {
    const response = await api.post(
        "/reservations/customer",
        reservationData
    );

    return response.data;
};

const customerBookingService = {
    getAvailability,
    createReservation
};

export default customerBookingService;
