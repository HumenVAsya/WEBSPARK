import React, { useRef } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

import styles from "./ProfileHeader.module.scss";
import logo from "/logo.svg";

interface ProfileHeaderProps {
  startDate: Date | null;
  endDate: Date | null;
  onStartDateChange: (date: Date | null) => void;
  onEndDateChange: (date: Date | null) => void;
}

const ProfileHeader: React.FC<ProfileHeaderProps> = ({
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
}) => {
  const startPickerRef = useRef<DatePicker | null>(null);
  const endPickerRef = useRef<DatePicker | null>(null);

  return (
    <div className={styles.header}>
      <div className={styles.avatarContainer}>
        <div className={styles.hexagon}>
          <img src={logo} alt="avatar" className={styles.avatarImg} />
        </div>
      </div>

      <div className={styles.info}>
        <div className={styles.nameRow}>
          <h1 className={styles.username}>monblanproject</h1>
          <span className={styles.startDate}>Start on 17-02-2016</span>
        </div>

        <div className={styles.stats}>
          <div className={styles.statItem}>
            <strong>870</strong> posts
          </div>
          <div className={styles.statItem}>
            <strong>11,787</strong> followers
          </div>
          <div className={styles.statItem}>
            <strong>112</strong> following
          </div>
        </div>

        <div className={styles.dateControl}>
          <span className={styles.label}>Date</span>

          <div className={styles.inputs}>

            <div className={styles.inputGroup}>
              <DatePicker
                ref={startPickerRef}
                selected={startDate ?? undefined}
                onChange={(date: Date | null) => onStartDateChange(date)}
                selectsStart
                startDate={startDate ?? undefined}
                endDate={endDate ?? undefined}
                placeholderText="from"
                dateFormat="dd_MM_yyyy"
                className={styles.dateInput}
                popperClassName={styles.datepickerPopper}
                calendarClassName={styles.datepickerCalendar}
              />

              <button
                className={`${styles.btn} ${styles.withBorder}`}
                onClick={() => onStartDateChange(null)}
                type="button"
              >
                <img src="/cross.svg" alt="clear" />
              </button>

              <button
                className={styles.btn}
                onClick={() => startPickerRef.current?.setOpen(true)}
                type="button"
              >
                <img src="/calendar.svg" alt="open calendar" />
              </button>
            </div>


            <div className={styles.inputGroup}>
              <DatePicker
                ref={endPickerRef}
                selected={endDate ?? undefined}
                onChange={(date: Date | null) => onEndDateChange(date)}
                selectsEnd
                startDate={startDate ?? undefined}
                endDate={endDate ?? undefined}
                minDate={startDate ?? undefined}
                placeholderText="to"
                dateFormat="dd_MM_yyyy"
                className={styles.dateInput}
                popperClassName={styles.datepickerPopper}
                calendarClassName={styles.datepickerCalendar}

              />

              <button
                className={`${styles.btn} ${styles.withBorder}`}
                onClick={() => onEndDateChange(null)}
                type="button"
              >
                <img src="/cross.svg" alt="clear" />
              </button>

              <button
                className={styles.btn}
                onClick={() => endPickerRef.current?.setOpen(true)}
                type="button"
              >
                <img src="/calendar.svg" alt="open calendar" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;
