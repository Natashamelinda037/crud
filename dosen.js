const APIURLDosen ='http://localhost:3000/api/dosen'

document.addEventListener('DOMContentLoaded', bacaDataDosen) //addEventListener bust baca body

async function bacaDataDosen(){
    try{
        const respon = await fetch(APIURLDosen)
        const data = await respon.json()
        const tbody = document.getElementById('tabelBodyDosen')
        tbody.innerHTML = '' //tbody bagaian dari html

        //perulangan
        data.forEach(dsn =>{
            const row = `
            <tr>
                <td>${dsn.id}</td>
                <td>${dsn.namaDosen}</td>
                <td>${dsn.Nidn}</td>
                <td>${dsn.Fakultas}</td>
                <td>
                    <button class="btn btn-sm btn-warning" type = 'button' onClick="editDataDosen(${dsn.id}, '${dsn.namaDosen}', '${dsn.Nidn}', '${dsn.Fakultas}')">Edit</button>
                    <button class="btn btn-sm btn-danger" type = 'button' onClick="deleteDataDosen(${dsn.id}, '${dsn.namaDosen}', '${dsn.Nidn}', '${dsn.Fakultas}')">Hapus</button>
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
document.getElementById('formDosen').addEventListener('submit', async function(e){ //e = error
    e.preventDefault()

    const id = document.getElementById('idDosen').value //const akan berisi data yang diambil dari form dengan identitas id
    const namaDosen = document.getElementById('namaDosen').value
    const Nidn = document.getElementById('Nidn').value
    const Fakultas = document.getElementById('Fakultas').value

    let url = APIURLDosen
    let metode = 'POST'

    if(id){
        url = `${APIURLDosen}/${id}`
        metode = 'PUT'
    }

    try{
        const respon = await fetch(url, {
            method: metode,
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({namaDosen, Nidn, Fakultas})
        })
        //kalau berhasil masukin data ada respon
        const results = await respon.json()
        alert((results.message || 'Operasi Berhasil!!'))
        document.getElementById('formDosen').reset()
        document.getElementById('idDosen').value = ''
        bacaDataDosen()
    }catch(error){
        console.error('error:' ,error)
        alert('Terjadi kesalahan pada sistem')

    }
})
//buat edit
window.editDataDosen = function(id, namaDosen, Nidn, Fakultas){
    document.getElementById('idDosen').value = id
    document.getElementById('namaDosen').value = namaDosen
    document.getElementById('Nidn').value = Nidn
    document.getElementById('Fakultas').value = Fakultas
    window.scrollTo(0,0) //kalau edit dia akan scroll ke atas
}
//buat delete
window.deleteDataDosen = async function(id){
    if(confirm('Yakin ingin menghapus?')){
        try {
            const respon = await fetch(`${APIURLDosen}/${id}`,{
                method: 'DELETE'
            })
            const result = await respon.json()
            alert(result.message)
            bacaDataDosen()
        } catch (error) {
            console.error('Error:',error)
            alert('Gagal menghapus Data')
        }
    }
}


