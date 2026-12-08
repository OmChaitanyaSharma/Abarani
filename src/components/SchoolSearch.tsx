"use client";

import { useState, useMemo } from "react";
import { Search, X, School as SchoolIcon, MessageSquare } from "lucide-react";
import { searchSchools } from "@/config/schools";
import { buildWhatsAppLink, inquiryMessages } from "@/config/seo";

interface SchoolSearchProps {
  limit?: number;
}

export default function SchoolSearch({ limit }: SchoolSearchProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const hasActiveSearch = searchQuery.trim().length > 0;

  const filteredSchools = useMemo(() => {
    const results = searchSchools(searchQuery);
    return limit ? results.slice(0, limit) : results;
  }, [searchQuery, limit]);

  return (
    <div className="w-full">
      {/* Search Input Bar */}
      <div className="relative max-w-2xl mx-auto mb-8">
        <div className="relative flex items-center">
          <Search className="absolute left-4 w-5 h-5 text-navy/50 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            maxLength={120}
            placeholder="Search by school name or initials (e.g. SSMS, KV, ADMS)..."
            className="w-full pl-12 pr-12 py-4 rounded-full bg-white border-[1.5px] border-navy/20 text-navy placeholder:text-navy/40 focus:outline-none focus:border-gold focus:ring-4 focus:ring-gold/15 transition-all shadow-[0_2px_8px_rgba(10,25,47,0.04)] font-sans text-base"
            aria-label="Search schools or institutions by name"
          />
          {hasActiveSearch && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="touch-target absolute right-3 p-1.5 text-navy/50 hover:text-navy transition-colors flex items-center justify-center rounded-full"
              aria-label="Clear search input"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Result Count Status */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-6 px-1">
        <p className="text-sm font-sans text-charcoal">
          {hasActiveSearch ? (
            <>
              Showing <span className="font-bold text-navy">{filteredSchools.length}</span>{" "}
              {filteredSchools.length === 1 ? "match" : "matches"} for &ldquo;
              <strong className="text-navy">{searchQuery.trim()}</strong>&rdquo;
            </>
          ) : (
            <>
              Showing <span className="font-bold text-navy">{filteredSchools.length}</span>{" "}
              featured institutions · Search above to find other schools in our record
            </>
          )}
        </p>

        {hasActiveSearch && (
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="touch-target px-3 py-1.5 text-xs font-poppins font-semibold text-gold-antique hover:underline"
          >
            Clear Search
          </button>
        )}
      </div>

      {/* Institutions Name Grid (Non-clickable cards — name display & direct enquiry only) */}
      {filteredSchools.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredSchools.map((school) => {
            const whatsappLink = buildWhatsAppLink(
              inquiryMessages.schoolUniform(school.name)
            );

            return (
              <div
                key={school.id}
                className="bg-white rounded-3xl border-[1.5px] border-navy/18 p-6 flex flex-col justify-between shadow-[0_2px_8px_rgba(10,25,47,0.04)]"
              >
                <div>
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-navy leading-snug mb-4">
                    {school.name}
                  </h3>
                </div>

                <div className="pt-4 border-t border-navy/10 flex items-center justify-end mt-auto">
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="touch-target inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-navy text-white text-xs font-poppins font-semibold hover:bg-gold hover:text-navy transition-colors min-h-[44px]"
                    aria-label={`Enquire on WhatsApp about ${school.name}`}
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-gold" />
                    <span>Enquire</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-16 px-4 bg-white rounded-3xl border-[1.5px] border-navy/18 shadow-[0_2px_8px_rgba(10,25,47,0.04)] max-w-xl mx-auto">
          <SchoolIcon className="w-12 h-12 text-navy/30 mx-auto mb-3" />
          <h3 className="font-serif text-xl font-bold text-navy mb-2">
            No institutions found
          </h3>
          <p className="text-sm text-charcoal mb-6 font-sans">
            Try searching with a different spelling or keyword. If your institution is not listed, our bespoke tailoring workshop can craft your custom uniform pattern.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="btn-pill btn-pill-outline text-xs"
            >
              Show Featured List
            </button>
            <a
              href={buildWhatsAppLink(inquiryMessages.bespokeTailoring())}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill btn-pill-navy text-xs"
            >
              <MessageSquare className="w-3.5 h-3.5 text-gold" />
              <span>Enquire on WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
