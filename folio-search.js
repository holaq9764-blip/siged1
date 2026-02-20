// Crear módulo AngularJS
var app = angular.module('student', []);

// Controlador para búsqueda por Folio
app.controller('studentController', function($scope, $http, $window) {
    
    // Inicializar variables
    $scope.folio = '';
    $scope.processing = 0;
    $scope.folioInvalido = 0;

    /**
     * Función principal para buscar por folio
     * Valida el folio y redireciona a la página de detalle
     */
    $scope.searchByFolio = function() {
        // Validar que el folio no esté vacío
        if (!$scope.folio || $scope.folio.trim() === '') {
            alert('Por favor ingresa un folio válido');
            return;
        }

        // Mostrar modal de carga
        $('#modal-loading').modal('show');
        $scope.processing = 1;
        
        // Simular validación
        setTimeout(function() {
            validarFolioEnBackend($scope.folio).then(function(resultado) {
                if (resultado && resultado.valido) {
                    // Si el folio es válido, redireccionarse a detalle.html
                    window.location.href = 'detalle.html?folio=' + encodeURIComponent($scope.folio);
                } else {
                    // Si no es válido, ocultar modal
                    $('#modal-loading').modal('hide');
                    $scope.processing = 0;
                    $scope.folioInvalido = 1;
                    $scope.$apply();
                }
            }).catch(function(error) {
                $('#modal-loading').modal('hide');
                $scope.processing = 0;
                $scope.folioInvalido = 1;
                $scope.$apply();
                console.error('Error al validar folio:', error);
            });
        }, 800);
    };

    /**
     * Función para validar el folio en el backend
     */
    function validarFolioEnBackend(folio) {
        return new Promise(function(resolve, reject) {
            var folioValido = '983984929002339400049';
            
            console.log('Folio ingresado:', folio);
            console.log('Folio válido:', folioValido);
            
            if (folio === folioValido) {
                console.log('Folio correcto - Redireccionando...');
                resolve({ valido: true });
            } else {
                console.log('Folio incorrecto');
                resolve({ valido: false });
            }
        });
    }

    /**
     * Función para reiniciar búsqueda
     */
    $scope.newSearch = function() {
        $scope.folio = '';
        $scope.folioInvalido = 0;
        $scope.processing = 0;
    };

    /**
     * Función para obtener datos globales
     */
    $scope.getAlumnosGlobales = function() {
        $scope.cifraAnualPeriodo = '2024-2025';
        $scope.cifraAnualAlumnosGlobales = '25,000,000';
        $scope.cifraAnualPreliminar = 0;
    };
});
