import { atom, selector } from "recoil";

export const networkAtom = atom({
  key: "networkAtom",
  default: 104,
});

export const jobsAtom = atom({
  key: "jobsAtom",
  default: 0,
});

export const notificationAtom = atom({
  key: "notificationAtom",
  default: 12,
});

export const messagingAtom = atom({
  key: "messagingAtom",
  default: 0,
});

export const totalNotificationSelector = selector({
  key: "totalNotificationSelector",
  get: ({ get }) => {
    const networkCount = get(networkAtom);
    const jobsCount = get(jobsAtom);
    const notificationCount = get(notificationAtom);
    const messagingCount = get(messagingAtom);
    return networkCount + jobsCount + notificationCount + messagingCount;
  },
});


// when connecting with backend , an asynchronous function cannot be put into atoms but instead we can place a selector which contains the asynchronous function  

//In Recoil, an atom's default value can either be a static value or a selector whose get function is async. This pattern—called Asynchronous Data Queries

import axios from "axios";
import { atom, selector } from "recoil";

export const notificationsAtom = atom({
  key: "notificationsAtom",
  default: selector({
    key: "notificationsAtomSelector",
    get: async () => {
      
      const res = await axios.get("https://sum-server.100xdevs.com/notifications");
      return res.data;
      
    },
  }),
});

export const totalNotificationSelectors = selector({
  key: "totalNotificationSelector",
  get: ({ get }) => {
    const allNotifications = get(notificationsAtom);
    return (
      allNotifications.network +
      allNotifications.jobs +
      allNotifications.messaging +
      allNotifications.notifications
    );
  },
});