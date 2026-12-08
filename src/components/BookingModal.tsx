import React, { useState, useEffect } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { BOOKINGS_EMAIL, WHATSAPP_NUMBER } from '../data/travelData';
import { buildGmailWebUrl, buildMailtoUrl, openUserMailClient } from '../utils/emailHelper';

export function BookingModal() {
  const { bookingModal, closeBookingModal, showToast } = useNavigation();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [pickupDate, setPickupDate] = useState('');
  const [pickupLocation, setPickupLocation] = useState('Bhopal, Madhya Pradesh');
  const [vehicleOption, setVehicleOption] = useState('Sedan (Dzire / Aura - 4+1)');
  const [emailPrepared, setEmailPrepared] = useState(false);

  useEffect(() => {
    if (bookingModal.isOpen) {
      setEmailPrepared(false);
    }
  }, [bookingModal.isOpen, bookingModal.subject]);

  if (!bookingModal.isOpen) return null;

  const isServiceMode = bookingModal.mode === 'service';
  const encodedSubject = encodeURIComponent(bookingModal.subject || 'Cab Booking Enquiry');
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hello OM TOUR AND TRAVELS, I would like to enquire about: ${bookingModal.subject || 'Cab Booking'}.\nName: ${name || 'Traveler'}\nPhone: ${phone || 'Not provided'}\nPickup: ${pickupLocation}\nDate: ${pickupDate || 'Flexible'}\nVehicle: ${vehicleOption}`,
  )}`;

  const emailDraft = {
    to: BOOKINGS_EMAIL,
    subject: `Enquiry for ${bookingModal.subject || 'Cab Booking'} - ${name.trim() || 'OM TOUR AND TRAVELS'}`,
    body: `Hello OM TOUR AND TRAVELS,\n\nRequirement: ${bookingModal.subject || 'Cab Booking'}\nName: ${name.trim() || 'Traveler'}\nPhone: ${phone.trim() || 'Not provided'}\nEmail: ${email.trim() || 'Not provided'}\nPickup Location: ${pickupLocation.trim() || 'Bhopal, Madhya Pradesh'}\nPickup Date: ${pickupDate || 'Flexible'}\nPreferred Vehicle: ${vehicleOption}`,
  };

  const emailUrl = buildMailtoUrl(emailDraft);
  const gmailWebUrl = buildGmailWebUrl(emailDraft);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    openUserMailClient(emailDraft);
    setEmailPrepared(true);
    showToast('Opened your email app with booking details!');
  };

  return (
    <div
      aria-labelledby="booking-modal-title"
      aria-modal="true"
      role="dialog"
      className="fixed inset-0 z-50 bg-primary/60 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeBookingModal();
      }}
    >
      <div className="bg-surface-container-lowest rounded-xl max-w-lg w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-outline-variant">
        <div className="bg-primary px-6 py-4 flex items-center justify-between sticky top-0 z-10">
          <div>
            <h3 className="font-title-md text-title-md text-on-primary" id="booking-modal-title">
              {isServiceMode ? 'Service Enquiry' : 'Request Vehicle Booking'}
            </h3>
            <p className="font-body-sm text-body-sm text-inverse-primary">
              Instant fare estimate &amp; availability confirmation from Bhopal
            </p>
          </div>
          <button
            aria-label="Close modal"
            className="text-inverse-primary hover:text-on-primary p-1.5 rounded-lg transition-colors cursor-pointer"
            onClick={closeBookingModal}
            type="button"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {isServiceMode ? (
          <div className="p-6 space-y-4">
            <p className="font-body-md text-body-md text-on-surface-variant">
              You are enquiring about: <strong className="text-primary">{bookingModal.subject}</strong>
            </p>
            <div className="space-y-3">
              <a
                className="w-full inline-flex items-center justify-center gap-2 bg-secondary-container text-primary font-label-lg text-label-lg px-5 py-3 rounded-lg hover:bg-secondary-fixed-dim transition-colors"
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20OM%20TOUR%20AND%20TRAVELS%2C%20I%20would%20like%20to%20enquire%20about%20${encodedSubject}.`}
                rel="noopener noreferrer"
                target="_blank"
              >
                <span className="material-symbols-outlined text-lg">chat</span>
                <span>Continue on WhatsApp</span>
              </a>
              <a
                className="w-full inline-flex items-center justify-center gap-2 bg-primary-container text-on-primary font-label-lg text-label-lg px-5 py-3 rounded-lg hover:bg-primary transition-colors"
                href={`mailto:${BOOKINGS_EMAIL}?subject=Enquiry%20for%20${encodedSubject}%20-%20OM%20TOUR%20AND%20TRAVELS`}
              >
                <span className="material-symbols-outlined text-lg">mail</span>
                <span>Open Email App</span>
              </a>
              <a
                className="w-full inline-flex items-center justify-center gap-2 border border-outline-variant text-primary font-label-lg text-label-lg px-5 py-3 rounded-lg hover:bg-surface-container-low transition-colors"
                href={buildGmailWebUrl({
                  to: BOOKINGS_EMAIL,
                  subject: `Enquiry for ${bookingModal.subject || 'Cab Service'} - OM TOUR AND TRAVELS`,
                  body: `Hello OM TOUR AND TRAVELS,\n\nI would like to enquire about ${bookingModal.subject}.`,
                })}
                rel="noopener noreferrer"
                target="_blank"
              >
                <span className="material-symbols-outlined text-lg">open_in_new</span>
                <span>Compose in Gmail Web</span>
              </a>
            </div>
          </div>
        ) : (
          <form className="p-6 space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="block font-label-md text-label-md text-primary mb-1.5">
                {bookingModal.mode === 'destination' ? 'Destination / Route' : 'Selected Vehicle / Trip'}
              </label>
              <input
                className="w-full h-12 px-3.5 rounded-lg bg-surface-container-low border border-outline-variant text-primary font-label-lg text-label-lg"
                readOnly
                type="text"
                value={bookingModal.subject || 'General Bhopal Cab Enquiry'}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-label-md text-label-md text-primary mb-1.5">Your Name</label>
                <input
                  className="w-full h-12 px-3.5 rounded-lg bg-surface-container-lowest border border-outline-variant focus:border-primary-container focus:ring-2 focus:ring-primary-container/20 font-body-md text-body-md"
                  placeholder="Enter full name"
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div>
                <label className="block font-label-md text-label-md text-primary mb-1.5">Phone Number</label>
                <input
                  className="w-full h-12 px-3.5 rounded-lg bg-surface-container-lowest border border-outline-variant focus:border-primary-container focus:ring-2 focus:ring-primary-container/20 font-body-md text-body-md"
                  placeholder="+91 XXXXX XXXXX"
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-label-md text-label-md text-primary mb-1.5">Email (Optional)</label>
                <input
                  className="w-full h-12 px-3.5 rounded-lg bg-surface-container-lowest border border-outline-variant focus:border-primary-container focus:ring-2 focus:ring-primary-container/20 font-body-md text-body-md"
                  placeholder="you@example.com"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div>
                <label className="block font-label-md text-label-md text-primary mb-1.5">Pickup Date</label>
                <input
                  className="w-full h-12 px-3.5 rounded-lg bg-surface-container-lowest border border-outline-variant focus:border-primary-container focus:ring-2 focus:ring-primary-container/20 font-body-md text-body-md"
                  required
                  type="date"
                  value={pickupDate}
                  onChange={(e) => setPickupDate(e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-label-md text-label-md text-primary mb-1.5">Preferred Category</label>
                <select
                  className="w-full h-12 px-3.5 rounded-lg bg-surface-container-lowest border border-outline-variant focus:border-primary-container focus:ring-2 focus:ring-primary-container/20 font-body-md text-body-md"
                  value={vehicleOption}
                  onChange={(e) => setVehicleOption(e.target.value)}
                >
                  <option>Sedan (Dzire / Aura - 4+1)</option>
                  <option>SUV (Scorpio / Tavera - 6+1 / 8+1)</option>
                  <option>MUV (Innova Crysta / Ertiga / Innova - 6+1 / 7+1)</option>
                  <option>Passenger Van (Eeco / Van)</option>
                  <option>Tempo Traveller (12 / 17 Seater)</option>
                </select>
              </div>
              <div>
                <label className="block font-label-md text-label-md text-primary mb-1.5">Pickup Location (Bhopal)</label>
                <input
                  className="w-full h-12 px-3.5 rounded-lg bg-surface-container-lowest border border-outline-variant focus:border-primary-container focus:ring-2 focus:ring-primary-container/20 font-body-md text-body-md"
                  placeholder="e.g. Bhopal Junction, Airport"
                  required
                  type="text"
                  value={pickupLocation}
                  onChange={(e) => setPickupLocation(e.target.value)}
                />
              </div>
            </div>

            {emailPrepared && (
              <div className="p-3.5 rounded-lg bg-primary-fixed text-on-primary-fixed font-body-sm text-body-sm flex flex-col gap-2.5">
                <div className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-lg shrink-0">check_circle</span>
                  <span>
                    Your email app has been opened with all booking details addressed to {BOOKINGS_EMAIL}. Press Send in
                    your mail app, or use Gmail Web below.
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <a
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-primary-container text-on-primary font-label-md text-label-md hover:bg-primary transition-colors"
                    href={emailUrl}
                  >
                    <span className="material-symbols-outlined text-sm">mail</span>
                    <span>Open Email App</span>
                  </a>
                  <a
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-primary text-primary font-label-md text-label-md hover:bg-surface-container-lowest transition-colors"
                    href={gmailWebUrl}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <span className="material-symbols-outlined text-sm">open_in_new</span>
                    <span>Compose in Gmail Web</span>
                  </a>
                </div>
              </div>
            )}

            <div className="pt-1 flex flex-col sm:flex-row items-center gap-3">
              <button
                className="w-full sm:flex-1 bg-secondary-container text-primary font-label-lg text-label-lg py-3 px-4 rounded-lg hover:bg-secondary-fixed-dim active:scale-95 transition-all cursor-pointer inline-flex items-center justify-center gap-1.5"
                type="submit"
              >
                <span className="material-symbols-outlined text-lg">mail</span>
                <span>Send via Email</span>
              </button>
              <a
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-lg border border-primary-container text-primary-container font-label-lg text-label-lg hover:bg-surface-container-low transition-colors"
                href={whatsappUrl}
                rel="noopener noreferrer"
                target="_blank"
              >
                <span className="material-symbols-outlined text-lg">chat</span>
                <span>WhatsApp</span>
              </a>
              <a
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-lg border border-outline-variant text-on-surface-variant font-label-lg text-label-lg hover:bg-surface-container-low transition-colors"
                href={gmailWebUrl}
                rel="noopener noreferrer"
                target="_blank"
              >
                <span className="material-symbols-outlined text-lg">open_in_new</span>
                <span>Gmail Web</span>
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
