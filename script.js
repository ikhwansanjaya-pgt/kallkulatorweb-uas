// Inisialisasi ukuran matriks
let matrixSize = 3;

// Fungsi untuk membuat input matriks
function createMatrixInputs(size) {
    const container = document.getElementById('matrix-input-container');
    container.innerHTML = '';
    
    for (let i = 0; i < size; i++) {
        const rowDiv = document.createElement('div');
        rowDiv.className = 'matrix-row';
        
        // Label baris
        const label = document.createElement('label');
        label.textContent = `Persamaan ${i+1}:`;
        rowDiv.appendChild(label);
        
        // Input koefisien
        for (let j = 0; j < size; j++) {
            const input = document.createElement('input');
            input.type = 'number';
            input.className = 'matrix-coeff';
            input.placeholder = `x${j+1}`;
            input.value = (i === j) ? '1' : '0';
            rowDiv.appendChild(input);
        }
        
        // Tanda sama dengan
        const equalSign = document.createElement('span');
        equalSign.textContent = '=';
        equalSign.style.margin = '0 15px';
        equalSign.style.fontWeight = 'bold';
        rowDiv.appendChild(equalSign);
        
        // Input konstanta
        const constantInput = document.createElement('input');
        constantInput.type = 'number';
        constantInput.className = 'matrix-constant';
        constantInput.placeholder = 'konstanta';
        constantInput.value = i + 1;
        rowDiv.appendChild(constantInput);
        
        container.appendChild(rowDiv);
    }
}

// Fungsi Gauss-Jordan
function gaussJordan(matrix) {
    const n = matrix.length;
    const steps = [];
    let m = matrix.map(row => [...row]);
    
    // Matriks awal
    steps.push({
        title: "Matriks Awal",
        matrix: JSON.parse(JSON.stringify(m))
    });
    
    for (let i = 0; i < n; i++) {
        // Cari pivot maksimum
        let maxRow = i;
        for (let j = i + 1; j < n; j++) {
            if (Math.abs(m[j][i]) > Math.abs(m[maxRow][i])) {
                maxRow = j;
            }
        }
        
        // Tukar baris jika perlu
        if (maxRow !== i) {
            [m[i], m[maxRow]] = [m[maxRow], m[i]];
            steps.push({
                title: `Tukar Baris ${i+1} dengan Baris ${maxRow+1}`,
                matrix: JSON.parse(JSON.stringify(m))
            });
        }
        
        // Buat pivot menjadi 1
        const pivot = m[i][i];
        if (Math.abs(pivot) > 1e-10) {
            for (let j = i; j <= n; j++) {
                m[i][j] /= pivot;
            }
        } else {
            throw new Error("Matriks tidak memiliki solusi unik");
        }
        
        // Eliminasi baris lain
        for (let j = 0; j < n; j++) {
            if (j !== i) {
                const factor = m[j][i];
                for (let k = i; k <= n; k++) {
                    m[j][k] -= factor * m[i][k];
                }
            }
        }
    }
    
    const solution = m.map(row => row[n]);
    return { solution, finalMatrix: m, steps };
}

// Fungsi interpolasi linear
function linearInterpolation(x1, y1, x2, y2, x) {
    if (Math.abs(x2 - x1) < 1e-10) {
        throw new Error("x1 dan x2 tidak boleh sama");
    }
    return y1 + ((x - x1) * (y2 - y1) / (x2 - x1));
}

// Tampilkan hasil Gauss-Jordan
function displayGaussResult(result) {
    const container = document.getElementById('gauss-result');
    let html = '';
    
    // Tampilkan langkah-langkah
    result.steps.forEach((step, index) => {
        html += `<div class="solution-step">`;
        html += `<div class="step-title">${step.title}:</div>`;
        step.matrix.forEach(row => {
            html += `<div style="font-family: monospace;">`;
            for (let i = 0; i < row.length - 1; i++) {
                html += `<span style="display: inline-block; width: 80px; text-align: right;">${row[i].toFixed(3)}</span>`;
            }
            html += `<span style="margin: 0 15px; font-weight: bold;">|</span>`;
            html += `<span style="display: inline-block; width: 80px; text-align: right; font-weight: bold;">${row[row.length-1].toFixed(3)}</span>`;
            html += `</div>`;
        });
        html += `</div>`;
    });
    
    // Tampilkan solusi
    html += `<div class="solution-step">`;
    html += `<div class="step-title">Solusi Sistem Persamaan:</div>`;
    result.solution.forEach((value, index) => {
        html += `<div>Variable x<sub>${index + 1}</sub> = <span class="highlight">${value.toFixed(6)}</span></div>`;
    });
    html += `</div>`;
    
    html += `<div class="success"><i class="fas fa-check-circle"></i> Perhitungan selesai dengan ${result.steps.length} langkah</div>`;
    
    container.innerHTML = html;
}

// Tampilkan hasil interpolasi
function displayInterpolationResult(x1, y1, x2, y2, x, y) {
    const container = document.getElementById('interpolation-result');
    
    let html = `<div class="solution-step">`;
    html += `<div class="step-title"><i class="fas fa-map-marker-alt"></i> Titik Data:</div>`;
    html += `<div>Titik 1: (${x1}, ${y1})</div>`;
    html += `<div>Titik 2: (${x2}, ${y2})</div>`;
    html += `<div>Nilai x yang diestimasi: ${x}</div>`;
    html += `</div>`;
    
    html += `<div class="solution-step">`;
    html += `<div class="step-title"><i class="fas fa-calculator"></i> Perhitungan:</div>`;
    html += `<div>y = ${y1} + ((${x} - ${x1}) × (${y2} - ${y1}) / (${x2} - ${x1}))</div>`;
    html += `<div>y = ${y1} + (${(x - x1).toFixed(3)} × ${(y2 - y1).toFixed(3)} / ${(x2 - x1).toFixed(3)})</div>`;
    html += `<div>y = ${y1} + ${((x - x1) * (y2 - y1) / (x2 - x1)).toFixed(3)}</div>`;
    html += `</div>`;
    
    html += `<div class="point-result">`;
    html += `<i class="fas fa-bullseye"></i> Untuk x = ${x}, diperoleh y = <span class="highlight">${y.toFixed(6)}</span>`;
    html += `</div>`;
    
    container.innerHTML = html;
}

// Fungsi untuk menampilkan tanggal
function displayCurrentDate() {
    const now = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    const dateString = now.toLocaleDateString('id-ID', options);
    document.getElementById('current-date').textContent = dateString;
}

// Fungsi untuk menampilkan tahun otomatis
function displayCurrentYear() {
    const currentYear = new Date().getFullYear();
    document.getElementById('current-year').textContent = currentYear;
}

// Fungsi untuk membuat AI badge
function createAIBadge() {
    const badge = document.createElement('div');
    badge.className = 'ai-badge';
    badge.innerHTML = `
        <i class="fas fa-robot"></i>
        <span>Dibantu oleh <span class="deepseek-logo">DeepSeek</span></span>
    `;
    document.body.appendChild(badge);
}

// Event listeners
document.getElementById('calculate-gauss').addEventListener('click', function() {
    try {
        const coeffInputs = document.querySelectorAll('.matrix-coeff');
        const constantInputs = document.querySelectorAll('.matrix-constant');
        
        if (coeffInputs.length === 0) {
            throw new Error("Matriks belum diinisialisasi");
        }
        
        const matrix = [];
        let row = [];
        let index = 0;
        
        for (let i = 0; i < coeffInputs.length; i++) {
            row.push(parseFloat(coeffInputs[i].value) || 0);
            
            if ((i + 1) % matrixSize === 0) {
                row.push(parseFloat(constantInputs[index].value) || 0);
                matrix.push(row);
                row = [];
                index++;
            }
        }
        
        const result = gaussJordan(matrix);
        displayGaussResult(result);
    } catch (error) {
        document.getElementById('gauss-result').innerHTML = 
            `<div class="error"><i class="fas fa-exclamation-triangle"></i> Error: ${error.message}</div>`;
    }
});

document.getElementById('calculate-interpolation').addEventListener('click', function() {
    try {
        const x1 = parseFloat(document.getElementById('x1').value) || 0;
        const y1 = parseFloat(document.getElementById('y1').value) || 0;
        const x2 = parseFloat(document.getElementById('x2').value) || 0;
        const y2 = parseFloat(document.getElementById('y2').value) || 0;
        const x = parseFloat(document.getElementById('x-value').value) || 0;
        
        if (isNaN(x1) || isNaN(y1) || isNaN(x2) || isNaN(y2) || isNaN(x)) {
            throw new Error("Semua nilai harus berupa angka");
        }
        
        if (Math.abs(x2 - x1) < 1e-10) {
            throw new Error("x1 dan x2 tidak boleh sama");
        }
        
        const y = linearInterpolation(x1, y1, x2, y2, x);
        displayInterpolationResult(x1, y1, x2, y2, x, y);
    } catch (error) {
        document.getElementById('interpolation-result').innerHTML = 
            `<div class="error"><i class="fas fa-exclamation-triangle"></i> Error: ${error.message}</div>`;
    }
});

document.getElementById('increase-size').addEventListener('click', function() {
    if (matrixSize < 5) {
        matrixSize++;
        createMatrixInputs(matrixSize);
    } else {
        alert("Maksimal 5 variabel untuk kenyamanan tampilan");
    }
});

document.getElementById('decrease-size').addEventListener('click', function() {
    if (matrixSize > 2) {
        matrixSize--;
        createMatrixInputs(matrixSize);
    } else {
        alert("Minimal 2 variabel untuk sistem persamaan linear");
    }
});

// Inisialisasi
document.addEventListener('DOMContentLoaded', function() {
    createMatrixInputs(matrixSize);
    displayCurrentDate();
    displayCurrentYear();
    createAIBadge();
    
    // Contoh perhitungan otomatis untuk demonstrasi
    setTimeout(() => {
        document.getElementById('calculate-interpolation').click();
    }, 500);
});