import React from 'react';
import {getSession} from 'next-auth/react';
import LogInPage from '../../components/pages/LogInPage';

export default function HomePage() {
  return (
    <LogInPage/>
  )
}
export async function getServerSideProps(context) {
  const session = await getSession(context);
  
  if(session){
    return {
      redirect: {
        destination: '/degreetable'
      }
    }
  }

  return {
    props: {session}
  }
}