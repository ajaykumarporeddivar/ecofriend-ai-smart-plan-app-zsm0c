import { type NextRequest } from 'next/server'
import { PLANTS, DISEASES, STATS, Plant, Disease } from '@/lib/data'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
}

export async function GET(request: NextRequest): Promise<Response> {
  const { searchParams } = request.nextUrl
  const entity = searchParams.get('entity')

  let responseData: { [key: string]: Plant[] | Disease[] | Record<string, number> } = {
    stats: STATS,
  }
  let totalCount = 0

  if (entity === 'plants') {
    responseData.plants = PLANTS
    totalCount = PLANTS.length
  } else if (entity === 'diseases') {
    responseData.diseases = DISEASES
    totalCount = DISEASES.length
  } else {
    // If no specific entity requested, return all
    responseData.plants = PLANTS
    responseData.diseases = DISEASES
    totalCount = PLANTS.length + DISEASES.length
  }

  return new Response(JSON.stringify({
    ok: true,
    data: {
      ...responseData,
      total: totalCount,
    },
  }), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      ...corsHeaders,
    },
  })
}

export async function POST(request: NextRequest): Promise<Response> {
  let body: unknown = {}
  try {
    body = await request.json()
  } catch (error) {
    // If body is not JSON, return an error
    return new Response(JSON.stringify({
      ok: false,
      message: 'Invalid JSON body',
    }), {
      status: 400,
      headers: {
        'Content-Type': 'application/json',
        ...corsHeaders,
      },
    })
  }

  return new Response(JSON.stringify({
    ok: true,
    message: 'Demo mode — data not persisted',
    received: body,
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