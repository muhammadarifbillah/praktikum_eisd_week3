import { NextRequest, NextResponse } from 'next/server';
import { tasks } from '../../../data/task';

export async function GET() {
    try {
        return NextResponse.json({ success: true, data: tasks });
    } catch (error) {
        return NextResponse.json({ success: false, message: 'Internal Server Error' }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { title } = body;

        if (!title) {
            return NextResponse.json({ success: false, message: 'Title is required' }, { status: 400 });
        }

        const newTask = {
            id: tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1,
            title,
            completed: false
        };

        tasks.push(newTask);

        return NextResponse.json({ success: true, data: newTask }, { status: 201 });
    } catch (error) {
        return NextResponse.json({ success: false, message: 'Internal Server Error' }, { status: 500 });
    }
}