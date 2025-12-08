export default function Page({ params }: { params: { service: string, city: string } }) {
  return (
    <div>
      <h1>{params.service} in {params.city}</h1>
    </div>
  );
}
