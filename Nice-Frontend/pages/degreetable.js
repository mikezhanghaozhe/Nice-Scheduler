import React from 'react';
import { useSession } from 'next-auth/react';
import DegreePage from '../components/pages/DegreePage';
import { AppWrapper } from '../context/AppContext';

export default function HomePage({catalog_data, degreereq_data, evalheader_data}) {
  const {data: session, status} = useSession({required: true});

  if(status === "authenticated"){
    return (
      <AppWrapper catalog_data = {catalog_data} 
                  degreereq_data = {degreereq_data} 
                  evalheader_data = {evalheader_data}
                  session = {session}
                  children = {<DegreePage/>}/>
    )
  }
}

import { loadCatalog } from '../lib/loadCatalog';
import {loadEvalheader} from '../lib/loadEvalheader';
import {loadDegreeReq} from '../lib/loadDegreeReq';

export async function getStaticProps() {
  const catalog_data = await loadCatalog();
  const degreereq_data = await loadDegreeReq();
  const evalheader_data = await loadEvalheader();

  return { props: { catalog_data, degreereq_data , evalheader_data } }
}