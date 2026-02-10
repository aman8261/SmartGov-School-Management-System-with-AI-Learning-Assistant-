export const downloadIdCard = (student) => {
    const canvas = document.createElement('canvas');
    canvas.width = 400;
    canvas.height = 250;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#ffffff';
    ctx.roundRect(0, 0, 400, 250, 16);
    ctx.fill();

    const gradient = ctx.createLinearGradient(0, 0, 400, 0);
    gradient.addColorStop(0, '#4f46e5');
    gradient.addColorStop(1, '#6366f1');
    ctx.fillStyle = gradient;
    ctx.roundRect(0, 0, 400, 60, [16, 16, 0, 0]);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 18px Inter, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Student Identity Card', 200, 38);

    ctx.fillStyle = '#e0e7ff';
    ctx.beginPath();
    ctx.arc(65, 120, 35, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#6366f1';
    ctx.font = 'bold 28px Inter, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(student.name.charAt(0), 65, 130);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 16px Inter, system-ui, sans-serif';
    ctx.fillText(student.name, 120, 95);

    ctx.fillStyle = '#64748b';
    ctx.font = '12px Inter, system-ui, sans-serif';
    ctx.fillText(`PRN: ${student.prn}`, 120, 115);
    ctx.fillText(`Class: ${student.class}`, 120, 133);
    ctx.fillText(`Guardian: ${student.guardian}`, 120, 151);
    ctx.fillText(`Contact: ${student.contact}`, 120, 169);

    ctx.fillStyle = '#f1f5f9';
    ctx.fillRect(0, 200, 400, 50);
    ctx.roundRect(0, 200, 400, 50, [0, 0, 16, 16]);
    ctx.fill();

    ctx.fillStyle = '#94a3b8';
    ctx.font = '10px Inter, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('This card is the property of the school. If found, please return.', 200, 225);

    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 2;
    ctx.roundRect(1, 1, 398, 248, 16);
    ctx.stroke();

    canvas.toBlob(blob => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${student.name.replace(/\s+/g, '_')}_ID_Card.png`;
        a.click();
        URL.revokeObjectURL(url);
    });
};
