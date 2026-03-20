import { GetServerSideProps } from "next";

export default function Dashboard({ user, notifications, analytics, currentTime }: any) {
  return (
    <div>
      <h1>Welcome {user.name}</h1>

      <h2>Analytics</h2>
      <p>Views: {analytics.pageViews}</p>

      <h2>Notifications</h2>
      {notifications.map((n: any) => (
        <div key={n.id}>{n.message}</div>
      ))}

      <p>Updated: {currentTime}</p>
    </div>
  );
}

export const getServerSideProps: GetServerSideProps = async () => {
  return {
    props: {
      user: { name: "Demo User" },
      notifications: [
        { id: "1", message: "Hello!", read: false }
      ],
      analytics: {
        pageViews: Math.floor(Math.random() * 1000),
      },
      currentTime: new Date().toISOString(),
    },
  };
};