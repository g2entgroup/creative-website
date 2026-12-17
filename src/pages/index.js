import React from 'react';
import Layout from '@theme/Layout';
import CreativeHome from '../components/CreativeHome';

export default function Home() {
  return (
    <Layout
      title="Creative Platform | Create. Distribute. Earn."
      description="Make music and videos, reach new fans, and earn directly from your work with Creative Platform."
      wrapperClassName="creative-home-layout"
    >
      <CreativeHome />
    </Layout>
  );
}
