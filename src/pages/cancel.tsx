import Link from 'next/link';


export default function Cancel() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-red-500 text-white">
      <svg className="w-24 h-24 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
      </svg>
      <h1 className="text-3xl font-bold">No se pudo procesar tu pago</h1>
      <Link href="/" className="mt-4 underline">Volver al inicio</Link>
    </div>
  );
}
