import React from 'react'
import DashboardLayout from '@/component/Layout/DashboardLayout';

const DashboardApp = ({ Component, pageProps }) => {

  return (
    <>
      <DashboardLayout>
        <Component {...pageProps} />
      </DashboardLayout>

    </>
  );
}

export default DashboardApp