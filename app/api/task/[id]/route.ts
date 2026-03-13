import { NextRequest, NextResponse } from 'next/server';
import { tasks } from '../../../../data/task';

export async function GET(
    request: NextRequest,
    context: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await context.params;
        const task = tasks.find(t => t.id === parseInt(id));

        if (!task) {
            return NextResponse.json({ success: false, message: 'Task tidak ditemukan' }, { status: 404 });
        }

        return NextResponse.json({ success: true, data: task });
    } catch (error) {
        return NextResponse.json({ success: false, message: 'Internal Server Error' }, { status: 500 });
    }
}

export async function PUT(
    request: NextRequest,
    context: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await context.params;
        const parsedId = parseInt(id);
        const body = await request.json();
        const { title, completed } = body;

        const taskIndex = tasks.findIndex(t => t.id === parsedId);

        if (taskIndex === -1) {
            return NextResponse.json({ success: false, message: 'Task tidak ditemukan' }, { status: 404 });
        }

        if (title !== undefined) {
            tasks[taskIndex].title = title;
        }
        if (completed !== undefined) {
            tasks[taskIndex].completed = completed;
        }

        return NextResponse.json({ success: true, data: tasks[taskIndex] });
    } catch (error) {
        return NextResponse.json({ success: false, message: 'Internal Server Error' }, { status: 500 });
    }
}

export async function DELETE(
    request: NextRequest,
    context: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await context.params;
        const parsedId = parseInt(id);
        const taskIndex = tasks.findIndex(t => t.id === parsedId);

        if (taskIndex === -1) {
            return NextResponse.json({ success: false, message: 'Task tidak ditemukan' }, { status: 404 });
        }

        tasks.splice(taskIndex, 1);

        return NextResponse.json({ success: true, message: 'Task berhasil dihapus' });
    } catch (error) {
        return NextResponse.json({ success: false, message: 'Internal Server Error' }, { status: 500 });
    }
}