 export default function Page({ params }: { params: { service: string } }) {
  return (
    <div>
      <h1>{params.service}</h1>
    </div>
  );
}