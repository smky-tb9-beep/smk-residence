import React, { useState } from 'react';
import { X, CheckCircle2, ArrowUpRight, Sparkles } from 'lucide-react';

export default function DossierModal({ isOpen, onClose, residence }) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    visitType: 'Private Helicopter / Chauffeur Viewing (Islamabad)',
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4 md:p-8 bg-black/70 backdrop-blur-md animate-fadeIn">
      <div
        className="max-w-xl w-full p-7 md:p-10 relative shadow-2xl hairline-box"
        style={{
          backgroundColor: 'var(--bg-primary)',
          color: 'var(--text-primary)',
        }}
      >
        <button
          onClick={resetAndClose}
          className="absolute top-6 right-6 w-10 h-10 hairline-box flex items-center justify-center hover:border-[#A67F58] transition-colors"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        {!submitted ? (
          <>
            <div className="flex items-center gap-2 text-xs font-mono tracking-[0.24em] uppercase text-[#A67F58] mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>SMK PRIVATE CLIENT OFFICE · PAKISTAN &amp; GLOBAL</span>
            </div>
            <h3 className="editorial-headline text-3xl md:text-4xl mb-2">
              {residence
                ? `Inquire: ${residence.name}`
                : 'Request the SMK Private Dossier'}
            </h3>
            <p className="text-xs md:text-sm opacity-75 mb-6 leading-relaxed">
              Receive the confidential architectural floorplans, specification
              monograph, and private allocation schedule from our Senior
              Advisory Desk in Islamabad, Karachi, Lahore, Dubai, or London.
            </p>

            {residence && (
              <div className="mb-6 p-4 hairline-box flex items-center justify-between text-xs font-mono">
                <span>
                  {residence.id} · {residence.totalSqm} m² Total
                </span>
                <span className="text-[#A67F58] font-semibold">
                  {residence.price}
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.2em] opacity-70 mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Full Name / Family Office"
                  value={formData.fullName}
                  onChange={(e) =>
                    setFormData({ ...formData, fullName: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-transparent hairline-box text-sm focus:outline-none focus:border-[#A67F58]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.2em] opacity-70 mb-1.5">
                    Private Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="client@privateoffice.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-transparent hairline-box text-sm focus:outline-none focus:border-[#A67F58]"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.2em] opacity-70 mb-1.5">
                    Direct Telephone / WhatsApp
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+92 300 000 0000"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-transparent hairline-box text-sm focus:outline-none focus:border-[#A67F58]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.2em] opacity-70 mb-1.5">
                  Preferred Consultation Format &amp; Lounge
                </label>
                <select
                  value={formData.visitType}
                  onChange={(e) =>
                    setFormData({ ...formData, visitType: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-transparent hairline-box text-sm focus:outline-none focus:border-[#A67F58]"
                >
                  <option className="bg-[#101A2C] text-white">
                    Private Helicopter / Chauffeur Viewing (Islamabad)
                  </option>
                  <option className="bg-[#101A2C] text-white">
                    Private Suite Consultation (Karachi · Lahore · Dubai)
                  </option>
                  <option className="bg-[#101A2C] text-white">
                    Confidential Digital Dossier &amp; Overseas Pakistani Brief
                  </option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full mt-2 flex items-center justify-center gap-2 bg-[#101A2C] text-[#F6F4EE] py-4 px-6 text-xs font-mono tracking-[0.22em] uppercase hover:bg-[#A67F58] transition-colors"
              >
                <span>Dispatch SMK Private Dossier</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </form>
          </>
        ) : (
          <div className="py-10 text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-[#A67F58] mx-auto" />
            <h4 className="editorial-headline text-3xl">
              Dossier Dispatched
            </h4>
            <p className="text-sm opacity-75 max-w-md mx-auto leading-relaxed">
              Thank you, <span className="font-medium">{formData.fullName}</span>.
              Our Senior Private Advisor at SMK Residence has dispatched the
              architectural monograph to{' '}
              <span className="underline">{formData.email}</span>.
            </p>
            <button
              onClick={resetAndClose}
              className="mt-4 px-8 py-3 hairline-box text-xs font-mono uppercase tracking-[0.2em] hover:border-[#A67F58]"
            >
              Return to Experience
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
