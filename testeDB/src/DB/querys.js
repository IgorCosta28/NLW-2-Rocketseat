let querys = {
    CREATE_TABLE: function (name='nameTable',campos) {
        const campoLength = Object.keys(campos).length
        let count = 0
        let campo = ''
        const create = 'CREATE TABLE'
        for (const key in campos) {
            count++
            campo += key + " " + campos[key] + (campoLength == count ? '':',')
        }
        return `${create} ${name} (${campo});`
    },
    INSERT_INTO: function (table,values) {
        const campoLength = Object.keys(values).length
        let count = 0
        let value = ''
        let campo = ''
        const insert = "INSERT INTO"
        for (const key in values) {
            count++
            campo += key +  (campoLength == count ? '':',')
            value += `'${values[key]}'` +  (campoLength == count ? '':',')
        }
        return `${insert} ${table} (${campo}) VALUES (${value});`
    }
}

module.exports = querys
