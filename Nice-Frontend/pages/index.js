import React from 'react';
import PublicSearchPage from '../components/pages/PublicSearchPage';
import { AppWrapper } from '../context/AppContext';

export default function HomePage({catalog_data, evalheader_data}) {
  return (
    <AppWrapper catalog_data = {catalog_data}
                evalheader_data = {evalheader_data}
                children = {<PublicSearchPage/>}/>
  )
}

import { loadCatalog } from '../lib/loadCatalog';
import { loadEvalheader } from '../lib/loadEvalheader';

export async function getStaticProps() {
  const catalog_data = await loadCatalog();
  const evalheader_data = await loadEvalheader();

  return { props: { catalog_data, evalheader_data } }
}