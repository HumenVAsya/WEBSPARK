import { useState } from 'react';
import MainLayout from './components/layout/MainLayout';
import ProfileHeader from './components/profile/ProfileHeader';
import Feed from './components/feed/Feed';

function App() {
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);

  return (
    <MainLayout>
      <ProfileHeader
        startDate={startDate}
        endDate={endDate}
        onStartDateChange={setStartDate}
        onEndDateChange={setEndDate}
      />
      <Feed startDate={startDate} endDate={endDate} />
    </MainLayout>
  )
}

export default App
