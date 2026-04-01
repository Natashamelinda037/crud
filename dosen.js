const APIURL ='http://localhost:3000/api/mahasiswa'

document.addEventListener('DOMContentLoaded', bacaData) //addEventListener bust baca body

async function bacaData(){
    try{
        const respon = await fetch(APIURL)
        const data = await respon.json()
        const tbody = document.getElementById('tabelBody')
        tbody.innerHTML = '' //tbody bagaian dari html

        //perulangan
        data.forEach(mhs =>{
            const row = `
            <tr>
                <td>${mhs.id}</td>
                <td>${mhs.nama}</td>
                <td>${mhs.nim}</td>
                <td>${mhs.fakultas}</td>
                <td>
                    <button class="btn btn-sm btn-warning" type = 'button' onClick="editData(${mhs.id}, '${mhs.nama}', '${mhs.nim}', '${mhs.fakultas}')">Edit</button>
                    <button class="btn btn-sm btn-danger" type = 'button' onClick="deleteData(${mhs.id}, '${mhs.nama}', '${mhs.nim}', '${mhs.fakultas}')">Hapus</button>
                </td>
            </tr>
            `
            tbody.innerHTML += row
        })

    }catch(error){    //kalau nanti kita lempar ga ketangkap dia akan nampilin error
        console.error('error:', error)
        alert('Gagal mengambil data, pastikan node js berjalan!')
    }
}
//file insert
document.getElementById('formMahasiswa').addEventListener('submit', async function(e){ //e = error
    e.preventDefault()

    const id = document.getElementById('id').value //const akan berisi data yang diambil dari form dengan identitas id
    const nama = document.getElementById('nama').value
    const nim = document.getElementById('nim').value
    const fakultas = document.getElementById('fakultas').value

    let url = APIURL
    let metode = 'POST'

    if(id){
        url = `${APIURL}/${id}`
        metode = 'PUT'
    }

    try{
        const respon = await fetch(url, {
            method: metode,
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({nama, nim, fakultas})
        })
        //kalau berhasil masukin data ada respon
        const results = await respon.json()
        alert((alert.message || 'Operasi Berhasil!!'))
        document.getElementById('formMahasiswa').reset()
        document.getElementById('id').value = ''
        bacaData()
    }catch(error){
        console.error('error:' ,error)
        alert('Terjadi kesalahan pada sistem')

    }
})
//buat edit
window.editData = function(id, nama, nim, fakultas){
    document.getElementById('id').value = id
    document.getElementById('nama').value = nama
    document.getElementById('nim').value = nim
    document.getElementById('fakultas').value = fakultas
    window.scrollTo(0,0) //kalau edit dia akan scroll ke atas
}
//buat delete
window.deleteData = async function(id){
    if(confirm('Yakin ingin menghapus?')){
        try {
            const respon = await fetch(`${APIURL}/${id}`,{
                method: 'DELETE'
            })
            const result = await respon.json()
            alert(result.message)
            bacaData()
        } catch (error) {
            console.error('Error:',error)
            alert('Gagal menghapus Data')
        }
    }
}


