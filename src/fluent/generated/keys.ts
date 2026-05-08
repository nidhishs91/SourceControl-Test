import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: 'da1dfe2f8047448ea0d08deb62451248'
                    }
                    br0: {
                        table: 'sys_script'
                        id: '2b368fdec11e43449d20e5b6319d8de6'
                    }
                    cs0: {
                        table: 'sys_script_client'
                        id: '9d0297f4491342be9813696a6a8c3ce7'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '7cc1c7ed8e6a47b987bcb311d3b1adae'
                    }
                    src_server_script_js: {
                        table: 'sys_module'
                        id: 'b7384d768f274f9588934eeceec1855d'
                    }
                }
            }
        }
    }
}
