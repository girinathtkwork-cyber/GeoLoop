import { supabase } from '../lib/supabase'; // imports supabase client connection

export const authService = {

  // SIGNUP
  async signup(email, password, username) { // creates new account

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          username,
        },
      },
    });

    if (error) {
      throw new Error(error.message);
    }

    return data;
  },

  // LOGIN
  async login(email, password) {

    const { data, error } =
      await supabase.auth.signInWithPassword({
        email,
        password,
      });

    if (error) {
      throw new Error(error.message);
    }

    return data;
  },

  // LOGOUT
  async logout() {

    const { error } =
      await supabase.auth.signOut();

    if (error) {
      throw new Error(error.message);
    }

    return true;
  },

  // GET CURRENT SESSION
  async getSession() {

    const { data, error } =
      await supabase.auth.getSession();

    if (error) {
      throw new Error(error.message);
    }

    return data.session;
  },

  // GET CURRENT USER
  async getUser() {

    const { data, error } =
      await supabase.auth.getUser();

    if (error) {
      throw new Error(error.message);
    }

    return data.user;
  },

  // LISTEN FOR AUTH CHANGES
  onAuthStateChange(callback) {

    return supabase.auth.onAuthStateChange(
      (event, session) => {
        callback(event, session);
      }
    );
  },
};