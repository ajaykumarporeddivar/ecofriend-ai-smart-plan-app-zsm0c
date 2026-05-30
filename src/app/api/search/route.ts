import { type NextRequest } from 'next/server'
import { PLANTS, DISEASES, Plant, Disease } from '@/lib/data'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
}

export async function GET(request: NextRequest): Promise<Response> {
  const { searchParams } = request.nextUrl
  const query = searchParams.get('q') || ''
  const type = searchParams.get('type')

  const lowerCaseQuery = query.toLowerCase()
  let results: (Plant | Disease)[] = []

  if (!query) {
    // If query is empty, return the first 5 plants
    results = PLANTS.slice(0, 5)
  } else {
    if (!type || type === 'plants') {
      const plantMatches = PLANTS.filter(plant =>
        plant.name.toLowerCase().includes(lowerCaseQuery) ||
        plant.type.toLowerCase().includes(lowerCaseQuery) ||
        plant.careGuide.some(tip => tip.toLowerCase().includes(lowerCaseQuery))
      )
      results.push(...plantMatches)
    }

    if (!type || type === 'diseases') {
      const diseaseMatches = DISEASES.filter(disease =>
        disease.name.toLowerCase().includes(lowerCaseQuery) ||
        disease.symptoms.some(symptom => symptom.toLowerCase().includes(lowerCaseQuery)) ||
        disease.organicTreatments.some(treatment => treatment.toLowerCase().includes(lowerCaseQuery))
      )
      results.push(...diseaseMatches)
    }
  }

  // Deduplicate results if searching across multiple types
  const uniqueResults = Array.from(new Set(results.map(item => item.id)))
    .map(id => results.find(item => item.id === id)!);

  const limitedResults = uniqueResults.slice(0, 20);

  return new Response(JSON.stringify({
    ok: true,
    data: {
      results: limitedResults,
      total: limitedResults.length,
      query: query,
    },
  }), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      ...corsHeaders,
    },
  })
}

export async function OPTIONS(): Promise<Response> {
  return new Response(null, {
    status: 200,
    headers: corsHeaders,
  })
}