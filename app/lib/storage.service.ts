import ImageKit from '@imagekit/nodejs';

const client = new ImageKit({
    privateKey: process.env.IMAGE_KIT_PK,
});

export async function imageUpload(file: File) {
    const ext = file.name.split('.').pop() || 'jpg';

    return client.files.upload({
        file,
        fileName: `event-${Date.now()}.${ext}`,
        folder: 'next-js-practice/event',
    });
}
