"use client";

import { useState } from "react";

export default function ReservationPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", date: "", time: "", guests: "2", occasion: "Aucune", notes: "",
  });

  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setSubmitted(true); };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-void pt-24">
      <div className="text-center px-6 py-12">
        <h1 className="font-display text-4xl md:text-5xl text-cream">Réservez Votre Table</h1>
        <p className="mt-4 text-muted text-sm">Ouvert tous les jours · 12h00 – 02h00</p>
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-ember/90 rounded-full mt-4">
          <span className="text-sm">🌙</span>
          <span className="text-xs text-cream font-medium">Ouvert jusqu&apos;à 02h00</span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form */}
          <div className="bg-deep-ink rounded-lg p-8 border border-line/30">
            {!submitted ? (
              <>
                <h2 className="font-display text-2xl text-cream mb-6">Formulaire de réservation</h2>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="name" className="block text-sm text-muted mb-1.5">Nom complet *</label>
                    <input type="text" id="name" name="name" required value={formData.name} onChange={handleChange} className="w-full px-4 py-3 bg-lacquer border border-line/50 rounded text-cream text-sm focus:outline-none focus:border-ember transition-colors" placeholder="Votre nom" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="email" className="block text-sm text-muted mb-1.5">Email *</label>
                      <input type="email" id="email" name="email" required value={formData.email} onChange={handleChange} className="w-full px-4 py-3 bg-lacquer border border-line/50 rounded text-cream text-sm focus:outline-none focus:border-ember transition-colors" placeholder="email@exemple.com" />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm text-muted mb-1.5">Téléphone *</label>
                      <input type="tel" id="phone" name="phone" required value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 bg-lacquer border border-line/50 rounded text-cream text-sm focus:outline-none focus:border-ember transition-colors" placeholder="+212 6XX XXX XXX" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="date" className="block text-sm text-muted mb-1.5">Date *</label>
                      <input type="date" id="date" name="date" required value={formData.date} onChange={handleChange} className="w-full px-4 py-3 bg-lacquer border border-line/50 rounded text-cream text-sm focus:outline-none focus:border-ember transition-colors" />
                    </div>
                    <div>
                      <label htmlFor="time" className="block text-sm text-muted mb-1.5">Heure *</label>
                      <select id="time" name="time" required value={formData.time} onChange={handleChange} className="w-full px-4 py-3 bg-lacquer border border-line/50 rounded text-cream text-sm focus:outline-none focus:border-ember transition-colors">
                        <option value="">Choisir</option>
                        {["12:00","12:30","13:00","13:30","14:00","19:00","19:30","20:00","20:30","21:00","21:30","22:00","22:30","23:00","23:30","00:00","00:30","01:00","01:30"].map(t => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="guests" className="block text-sm text-muted mb-1.5">Couverts *</label>
                      <select id="guests" name="guests" value={formData.guests} onChange={handleChange} className="w-full px-4 py-3 bg-lacquer border border-line/50 rounded text-cream text-sm focus:outline-none focus:border-ember transition-colors">
                        {Array.from({ length: 20 }, (_, i) => i + 1).map(n => (
                          <option key={n} value={n}>{n} {n === 1 ? "personne" : "personnes"}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="occasion" className="block text-sm text-muted mb-1.5">Occasion spéciale</label>
                    <select id="occasion" name="occasion" value={formData.occasion} onChange={handleChange} className="w-full px-4 py-3 bg-lacquer border border-line/50 rounded text-cream text-sm focus:outline-none focus:border-ember transition-colors">
                      <option>Aucune</option>
                      <option>Anniversaire</option>
                      <option>Dîner romantique</option>
                      <option>Repas d&apos;affaires</option>
                      <option>Autre</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="notes" className="block text-sm text-muted mb-1.5">Demandes spéciales</label>
                    <textarea id="notes" name="notes" rows={3} value={formData.notes} onChange={handleChange} className="w-full px-4 py-3 bg-lacquer border border-line/50 rounded text-cream text-sm focus:outline-none focus:border-ember transition-colors resize-none" placeholder="Allergies, préférences..." />
                  </div>
                  <button type="submit" className="w-full py-3.5 bg-ember text-cream font-medium rounded hover:bg-ember/90 transition-all duration-300">
                    Confirmer la Réservation
                  </button>
                </form>
              </>
            ) : (
              <div className="text-center py-12">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-jade/20 flex items-center justify-center">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-jade"><path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </div>
                <h3 className="font-display text-xl text-cream mb-2">Merci !</h3>
                <p className="text-muted text-sm">Votre demande de réservation a été reçue. Notre équipe vous contactera dans les meilleurs délais.</p>
              </div>
            )}
          </div>

          {/* Right side */}
          <div className="space-y-8">
            <div className="bg-deep-ink rounded-lg p-8 border border-line/30 text-center">
              <h2 className="font-display text-2xl text-cream mb-4">Réservation rapide</h2>
              <p className="text-muted text-sm mb-6">Préférez WhatsApp ? Notre équipe répond rapidement.</p>
              <a href="https://wa.me/212610577321?text=Bonjour, je souhaite réserver une table chez MYOGI" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 px-8 py-4 bg-[#25D366] text-white font-medium rounded-lg hover:bg-[#20BD5A] transition-all duration-300 text-lg">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                Réserver via WhatsApp
              </a>
              <p className="text-muted text-xs mt-4">Notre équipe répond rapidement sur WhatsApp</p>
            </div>

            <div className="bg-deep-ink rounded-lg p-8 border border-line/30">
              <h3 className="font-display text-lg text-cream mb-4">Informations</h3>
              <ul className="space-y-3 text-sm text-muted">
                <li className="flex items-start gap-2"><span>📍</span><span>Boulevard Mohamed 6, Résidence Koutoubia 2, Marrakech 40000</span></li>
                <li className="flex items-center gap-2"><span>📞</span><a href="tel:0524458910" className="hover:text-cream transition-colors">05 24 45 89 10</a></li>
                <li className="flex items-center gap-2"><span>🕐</span><span>Tous les jours : 12h00 – 02h00</span></li>
                <li className="flex items-center gap-2"><span>💰</span><span>Budget moyen : 40–60 EUR / personne</span></li>
              </ul>
            </div>

            <a href="tel:0524458910" className="block w-full py-3.5 text-center border border-cream/30 text-cream font-medium rounded hover:border-cream/60 transition-all duration-300">
              📞 Appeler directement
            </a>
          </div>
        </div>

        {/* Map */}
        <div className="mt-16 rounded-lg overflow-hidden border border-line/30">
          <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3397.0!2d-8.0!3d31.63!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDM3JzQ4LjAiTiA4wrAwMCcwMC4wIlc!5e0!3m2!1sfr!2sma!4v1" width="100%" height="350" style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) brightness(0.8) contrast(1.2)" }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Localisation MYŌGI Restaurant Marrakech" />
        </div>
        <p className="mt-6 text-center text-muted text-sm">📍 Boulevard Mohamed 6, Résidence Koutoubia 2, Marrakech 40000, Maroc</p>
      </div>
    </div>
  );
}
