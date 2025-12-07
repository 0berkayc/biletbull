function redirectToPayment(eventTitle, eventDate, eventTime, eventPrice, eventCategory) {
    // Ödeme sayfasına yönlendirme
    const paymentUrl = `/odeme.html?title=${encodeURIComponent(eventTitle)}&date=${encodeURIComponent(eventDate)}&time=${encodeURIComponent(eventTime)}&price=${encodeURIComponent(eventPrice)}&category=${encodeURIComponent(eventCategory)}`;
    window.location.href = paymentUrl;
}