import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth.config';

export async function GET(req: NextRequest) {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    // Mock analytics data
    const analyticsData = {
      monthlyRevenue: [
        { month: 'Jan', value: 4000 },
        { month: 'Feb', value: 3000 },
        { month: 'Mar', value: 2000 },
        { month: 'Apr', value: 2780 },
        { month: 'May', value: 1890 },
        { month: 'Jun', value: 2390 },
      ],
      userGrowth: [
        { month: 'Jan', value: 100 },
        { month: 'Feb', value: 150 },
        { month: 'Mar', value: 200 },
        { month: 'Apr', value: 280 },
        { month: 'May', value: 350 },
        { month: 'Jun', value: 450 },
      ],
      topProducts: [
        { name: 'Product A', sales: 1200 },
        { name: 'Product B', sales: 800 },
        { name: 'Product C', sales: 600 },
        { name: 'Product D', sales: 400 },
      ],
      conversionRate: 3.45,
      bounceRate: 42.5,
    };

    return NextResponse.json(analyticsData);
  } catch (error) {
    console.error('Analytics error:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}
