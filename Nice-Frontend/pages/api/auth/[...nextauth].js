import NextAuth from "next-auth"
import GoogleProvider from "next-auth/providers/google"
import { MongoDBAdapter } from "@next-auth/mongodb-adapter"
import clientPromise from "../../../utils/mongodb"
import * as CONSTANTS from '../../../components/Constants';

export const authOptions = {
  pages: {
    signIn: '/auth/login',
    // signOut: '/auth/signout',
    // error: '/auth/error', // Error code passed in query string as ?error=
    // verifyRequest: '/auth/verify-request', // (used for check email message)
    newUser: '/auth/coolstart' // New users will be directed here on first sign in (leave the property out if not of interest)
  },
  theme: {
    colorScheme: "dark", // "auto" | "dark" | "light"
    brandColor: "", // Hex color code
    logo: "", // Absolute URL to image
    buttonText: "" // Hex color code
  },
  adapter: MongoDBAdapter(clientPromise),
  session: {
    // Choose how you want to save the user session.
    // The default is `"jwt"`, an encrypted JWT (JWE) stored in the session cookie.
    // If you use an `adapter` however, we default it to `"database"` instead.
    // You can still force a JWT session by explicitly defining `"jwt"`.
    // When using `"database"`, the session cookie will only contain a `sessionToken` value,
    // which is used to look up the session in the database.
    strategy: "database",
  
    // Seconds - How long until an idle session expires and is no longer valid.
    maxAge: 60 * 60, // 1 hour
  
    // Seconds - Throttle how frequently to write to database to extend a session.
    // Use it to limit write operations. Set to 0 to always update the database.
    // Note: This option is ignored if using JSON Web Tokens
    updateAge: 24 * 60 * 60, // 24 hours
  },
  // Configure one or more authentication providers
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    // ...add more providers here
  ],
  secret: process.env.JWT_SECRET,
  callbacks: {
    async signIn({ user, account, profile, email, credentials }) {
      if(account.provider !== "google"){
        // only support google account
        return false;
      }
      if(! (profile.email_verified && profile.email.endsWith("@rice.edu"))){
        // email is verified and email ends with rice.edu
        return false
      }

      return true;
    },
    async redirect({ url, baseUrl }) {
      return baseUrl
    },
    async session({ session, user, token }) {
      session.user.id = user.id;
      return Promise.resolve(session);
    },
    async jwt({ token, user, account, profile, isNewUser }) {
      return token
    }
  },
  events: {
    async signIn({user, account, profile, isNewUser}){
      if(isNewUser){
        console.log("this is a new user with id: ", user.id);
      }else{
        console.log("this is an old user");
      }
    },
    async signOut(message) { /* on signout */ },
    async createUser(message) {
      const {user} = message;
      const {id, name, email, image, emailVerified} = user;
      
      // create & insert document into the database
      fetch(process.env.NEXT_PUBLIC_MONGO_USERINFO_REQUEST_URL, {
          method: 'POST',
          body: JSON.stringify({
            requestType: CONSTANTS.REQUESTTYPE_USERINFO_CREATEUSERSETTING,
            userId: id
          })
        })
    },
    async updateUser(message) { /* user updated - e.g. their email was verified */ },
    async linkAccount(message) { /* account (e.g. Twitter) linked to a user */ },
    async session(message) { /* session is active */ },
  }
}

export default NextAuth(authOptions)