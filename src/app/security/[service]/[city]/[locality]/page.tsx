export default function Page({ params }: { params: { service: string, city: string, locality: string } }) {
  return (
    <div>
      <h1>{params.service} in {params.city}, {params.locality}</h1>
    </div>
  );
}