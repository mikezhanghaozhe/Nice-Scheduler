import React from 'react';
import {useSession} from 'next-auth/react';
import PresetPage from '../../components/pages/PresetPage';
import { AppWrapper } from '../../context/AppContext';

export default function HomePage({catalog_data, degreereq_data}) {
  const {data: session, status} = useSession({required: true});

  if(status === "authenticated"){
    return (
      <AppWrapper catalog_data = {catalog_data} 
                  degreereq_data = {degreereq_data} 
                  children = {<PresetPage/>}/>
    )
  }
}

import { loadCatalog } from '../../lib/loadCatalog';
import {loadDegreeReq} from '../../lib/loadDegreeReq';

// This function runs only on the server side
export async function getStaticProps() {
  // Instead of fetching your `/api` route you can call the same
  // function directly in `getStaticProps`
  const catalog_data = await loadCatalog();
  const degreereq_data = await loadDegreeReq();

  // Props returned will be passed to the page component
  return { props: { catalog_data, degreereq_data} }
}