import React from 'react';
import DegreePage from '../components/pages/DegreePage';
import { AppWrapper } from '../context/AppContext';

export default function HomePage({catalog_data, degreereq_data, evalheader_data}) {
  return (
    <AppWrapper catalog_data = {catalog_data} 
                degreereq_data = {degreereq_data} 
                evalheader_data = {evalheader_data}
                children = {<DegreePage/>}/>
  )
}

import { loadCatalog } from '../lib/loadCatalog';
import {loadEvalheader} from '../lib/loadEvalheader';
import {loadDegreeReq} from '../lib/loadDegreeReq';

// This function runs only on the server side
export async function getStaticProps() {
  // Instead of fetching your `/api` route you can call the same
  // function directly in `getStaticProps`
  const catalog_data = await loadCatalog();
  const degreereq_data = await loadDegreeReq();
  const evalheader_data = await loadEvalheader();

  // Props returned will be passed to the page component
  return { props: { catalog_data, degreereq_data , evalheader_data} }
}