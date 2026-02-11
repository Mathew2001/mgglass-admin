import React, { useEffect } from 'react';
import { useWatch, useFormContext } from 'react-hook-form';

const DEFAULT_BUSINESS_HOURS = [
  {
    day: { en: 'Sunday', he: 'ראשון' },
    isOpen: true,
    hours: { openingTime: '08:00', closingTime: '17:00' },
  },
  {
    day: { en: 'Monday', he: 'שני' },
    isOpen: true,
    hours: { openingTime: '08:00', closingTime: '17:00' },
  },
  {
    day: { en: 'Tuesday', he: 'שלישי' },
    isOpen: true,
    hours: { openingTime: '08:00', closingTime: '17:00' },
  },
  {
    day: { en: 'Wednesday', he: 'רביעי' },
    isOpen: true,
    hours: { openingTime: '08:00', closingTime: '17:00' },
  },
  {
    day: { en: 'Thursday', he: 'חמישי' },
    isOpen: true,
    hours: { openingTime: '08:00', closingTime: '17:00' },
  },
  {
    day: { en: 'Friday', he: 'שישי' },
    isOpen: true,
    hours: { openingTime: '08:00', closingTime: '17:00' },
  },
  {
    day: { en: 'Saturday', he: 'שבת' },
    isOpen: true,
    hours: { openingTime: '08:00', closingTime: '17:00' },
  },
];

const BusinessHoursInput = ({ control, register, name = "businessHours" }) => {
  const { setValue } = useFormContext();
  const daysOfWeek = [
    { value: { en: 'Sunday', he: 'ראשון' }, label: 'ראשון' },
    { value: { en: 'Monday', he: 'שני' }, label: 'שני' },
    { value: { en: 'Tuesday', he: 'שלישי' }, label: 'שלישי' },
    { value: { en: 'Wednesday', he: 'רביעי' }, label: 'רביעי' },
    { value: { en: 'Thursday', he: 'חמישי' }, label: 'חמישי' },
    { value: { en: 'Friday', he: 'שישי' }, label: 'שישי' },
    { value: { en: 'Saturday', he: 'שבת' }, label: 'שבת' },
  ];

  // Check and set defaults if not set
  const businessHours = useWatch({ control, name }) ?? [];

  useEffect(() => {
    // If no business hours are set, default all 7 days
    if (!businessHours || businessHours.length !== 7) {
      setValue(name, DEFAULT_BUSINESS_HOURS);
    }
    // eslint-disable-next-line
  }, []); // Only once on mount

  // Always derive current businessHours array (after possibly defaulted)
  const currentHours =
    businessHours && businessHours.length === 7
      ? businessHours
      : DEFAULT_BUSINESS_HOURS;


  const updateDayHours = (dayIndex, field, value) => {
    const updatedHours = [...currentHours];
    if (field === 'isOpen') {
      updatedHours[dayIndex].isOpen = value;
    } else if (field === 'openingTime') {
      updatedHours[dayIndex].hours.openingTime = value;
    } else if (field === 'closingTime') {
      updatedHours[dayIndex].hours.closingTime = value;
    }
    setValue(name, updatedHours);
  };

  return (
    <div className="mb-3">
      <label className="form-label fw-medium mb-3">שעות פעילות</label>
      <div className="border rounded p-3">
        {daysOfWeek.map((day, i) => {
          // Find by .en string
          const dayIndex = currentHours.findIndex(
            h => h.day.en === day.value.en
          );
          const dayHours =
            dayIndex >= 0
              ? currentHours[dayIndex]
              : {
                  day: day.value,
                  isOpen: true,
                  hours: { openingTime: '08:00', closingTime: '17:00' },
                };

          return (
            <div key={day.value.he} className="mb-3 pb-3 border-bottom">
              <div className="d-flex align-items-center justify-content-between mb-2">
                <label className="form-label mb-0 fw-medium">
                  {day.label}
                </label>
                <div className="form-check form-switch">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    checked={dayHours.isOpen}
                    onChange={e =>
                      updateDayHours(dayIndex, 'isOpen', e.target.checked)
                    }
                  />
                  <label
                    className="form-check-label"
                    htmlFor={`isOpen-${day.value.he}`}
                  >
                    פתוח
                  </label>
                </div>
              </div>
              {dayHours.isOpen && (
                <div className="row g-2">
                  <div className="col-6">
                    <label className="form-label small">שעת פתיחה</label>
                    <input
                      type="time"
                      className="form-control"
                      value={dayHours.hours?.openingTime || '08:00'}
                      onChange={e =>
                        updateDayHours(dayIndex, 'openingTime', e.target.value)
                      }
                    />
                  </div>
                  <div className="col-6">
                    <label className="form-label small">שעת סגירה</label>
                    <input
                      type="time"
                      className="form-control"
                      value={dayHours.hours?.closingTime || '17:00'}
                      onChange={e =>
                        updateDayHours(dayIndex, 'closingTime', e.target.value)
                      }
                    />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
      {/* Hidden input to register with react-hook-form */}
      <input type="hidden" {...register(name)} />
    </div>
  );
};

export default BusinessHoursInput;
