import { GetServerSideProps } from "next";

export default function AboutSSR({ time }: any) {
  return <p>SSR page: {time}</p>;
}

export const getServerSideProps: GetServerSideProps = async () => {
  return {
    props: {
      time: new Date().toISOString(),
    },
  };
};