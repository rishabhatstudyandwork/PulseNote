import { create } from 'zustand';

const saved = JSON.parse(localStorage.getItem('session') || 'null');

const useSession = create((set,get)=>({
  user: saved?.user || null,
  token: saved?.token || null,
  login: ({ user, token })=>{
    localStorage.setItem('session', JSON.stringify({ user, token }));
    set({ user, token });
  },
  logout: ()=>{
    localStorage.removeItem('session');
    set({ user:null, token:null });
  }
}));

export default useSession;
