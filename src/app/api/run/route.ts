import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { sequenceId } = await request.json();
    
    // In a real application, this would trigger the actual workflow execution
    console.log(`Running workflow sequence: ${sequenceId}`);
    
    // Simulate workflow execution time
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock response
    return NextResponse.json({
      success: true,
      result: {
        sequenceId,
        completedAt: new Date().toISOString(),
        status: 'completed',
      },
    });
  } catch (error) {
    console.error('Error running workflow sequence:', error);
    return NextResponse.json({ error: 'Failed to run workflow sequence' }, { status: 500 });
  }
}
