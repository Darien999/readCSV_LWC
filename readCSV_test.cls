public without sharing class readCSV_test {
    @AuraEnabled
    public static void procesarIdentificadores(List<String> listaIds) {
        System.debug('Lote recibido: ' + listaIds.size());

        // Ejemplo: guardar en objeto custom
        /*List<MiObjeto__c> registros = new List<MiObjeto__c>();
        for (String idVal : listaIds) {
            registros.add(new MiObjeto__c(Identificador__c = idVal));
        }
        insert registros;*/


        listaIds = estress(listaIds);
    

        system.debug('Terminado '+listaIds[10]);
    }

    public static List<String> estress(List<String> data) {
        for (Integer i = 0; i < data.size(); i++) {
            for (Integer j = 0; j < 10; j++) {
                data[i] = data[i] + '_test';
            }
        }
        return data;
    }

}

