import React, { useState, useEffect } from 'react';
import LoadingScreen from './components/LoadingScreen';
import Hero from './components/Hero';
import WhyJoinUs from './components/WhyJoinUs';
import OurPrograms from './components/OurPrograms';
import Transformations from './components/Transformations';
import Plans from './components/Plans';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-black text-white min-h-screen font-body selection:bg-[#C8A55F] selection:text-black">
      {loading && <LoadingScreen />}

      {!loading && (
        <>
          <Hero />
          <WhyJoinUs />
          <OurPrograms />
          <Transformations />
          <Plans />
        </>
      )}
    </div>
  );
}

export default App;
