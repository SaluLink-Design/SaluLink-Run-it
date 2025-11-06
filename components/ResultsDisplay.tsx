'use client';

interface ICDDetail {
  'ICD-CODE': string;
  'DESCRIPTION': string;
}

interface TreatmentProtocol {
  condition: string;
  diagnostic_protocols: {
    'Procedure or Test Description (Diagnostic)': string | null;
    'Procedure or Test Code (Diagnostic)': string | null;
    'Number of Procedures or Tests We Cover (Diagnostic)': string | null;
  };
  ongoing_management_protocols: {
    'Procedure or Test Description (Ongoing Management)': string | null;
    'Procedure or Test Code (Ongoing Management)': string | null;
    'Number of Procedures or Tests We Cover (Ongoing Management)': string | null;
  };
}

interface ConditionData {
  condition_name: string;
  icd_details: ICDDetail[];
  treatment_protocols: TreatmentProtocol[];
}

interface Results {
  clinical_note: string;
  identified_conditions_data: ConditionData[];
}

interface ResultsDisplayProps {
  results: Results;
}

export default function ResultsDisplay({ results }: ResultsDisplayProps) {
  if (!results.identified_conditions_data || results.identified_conditions_data.length === 0) {
    return (
      <div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">
          Analysis Results
        </h2>
        <div className="bg-yellow-50 border border-yellow-200 text-yellow-700 px-4 py-3 rounded">
          No relevant Cardiovascular or Endocrine conditions identified in the note.
        </div>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-semibold text-gray-900 mb-4">
        Analysis Results
      </h2>
      <div className="space-y-6 max-h-[calc(100vh-300px)] overflow-y-auto">
        {results.identified_conditions_data.map((conditionData, index) => (
          <div
            key={index}
            className="border border-gray-200 rounded-lg p-4 bg-gray-50"
          >
            <h3 className="text-xl font-semibold text-primary-700 mb-3">
              {conditionData.condition_name}
            </h3>

            {/* ICD Codes */}
            {conditionData.icd_details && conditionData.icd_details.length > 0 && (
              <div className="mb-4">
                <h4 className="font-semibold text-gray-800 mb-2">
                  ICD Codes ({conditionData.icd_details.length})
                </h4>
                <div className="space-y-2">
                  {conditionData.icd_details.map((icd, icdIndex) => (
                    <div
                      key={icdIndex}
                      className="bg-white p-3 rounded border border-gray-200"
                    >
                      <span className="font-mono text-sm font-semibold text-primary-600">
                        {icd['ICD-CODE']}
                      </span>
                      <span className="text-gray-600 ml-2">
                        {icd['DESCRIPTION']}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Treatment Protocols */}
            {conditionData.treatment_protocols &&
              conditionData.treatment_protocols.length > 0 && (
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">
                    Treatment Protocols ({conditionData.treatment_protocols.length})
                  </h4>
                  <div className="space-y-3">
                    {conditionData.treatment_protocols.map(
                      (protocol, protocolIndex) => (
                        <div
                          key={protocolIndex}
                          className="bg-white p-3 rounded border border-gray-200"
                        >
                          {/* Diagnostic Protocols */}
                          {protocol.diagnostic_protocols[
                            'Procedure or Test Description (Diagnostic)'
                          ] && (
                            <div className="mb-2">
                              <span className="text-xs font-semibold text-gray-500 uppercase">
                                Diagnostic:
                              </span>
                              <div className="mt-1 text-sm">
                                <div className="font-medium text-gray-800">
                                  {
                                    protocol.diagnostic_protocols[
                                      'Procedure or Test Description (Diagnostic)'
                                    ]
                                  }
                                </div>
                                {protocol.diagnostic_protocols[
                                  'Procedure or Test Code (Diagnostic)'
                                ] && (
                                  <div className="text-gray-600 mt-1">
                                    Code:{' '}
                                    {
                                      protocol.diagnostic_protocols[
                                        'Procedure or Test Code (Diagnostic)'
                                      ]
                                    }
                                  </div>
                                )}
                                {protocol.diagnostic_protocols[
                                  'Number of Procedures or Tests We Cover (Diagnostic)'
                                ] && (
                                  <div className="text-gray-600">
                                    Coverage:{' '}
                                    {
                                      protocol.diagnostic_protocols[
                                        'Number of Procedures or Tests We Cover (Diagnostic)'
                                      ]
                                    }
                                  </div>
                                )}
                              </div>
                            </div>
                          )}

                          {/* Ongoing Management Protocols */}
                          {protocol.ongoing_management_protocols[
                            'Procedure or Test Description (Ongoing Management)'
                          ] && (
                            <div>
                              <span className="text-xs font-semibold text-gray-500 uppercase">
                                Ongoing Management:
                              </span>
                              <div className="mt-1 text-sm">
                                <div className="font-medium text-gray-800">
                                  {
                                    protocol.ongoing_management_protocols[
                                      'Procedure or Test Description (Ongoing Management)'
                                    ]
                                  }
                                </div>
                                {protocol.ongoing_management_protocols[
                                  'Procedure or Test Code (Ongoing Management)'
                                ] && (
                                  <div className="text-gray-600 mt-1">
                                    Code:{' '}
                                    {
                                      protocol.ongoing_management_protocols[
                                        'Procedure or Test Code (Ongoing Management)'
                                      ]
                                    }
                                  </div>
                                )}
                                {protocol.ongoing_management_protocols[
                                  'Number of Procedures or Tests We Cover (Ongoing Management)'
                                ] && (
                                  <div className="text-gray-600">
                                    Coverage:{' '}
                                    {
                                      protocol.ongoing_management_protocols[
                                        'Number of Procedures or Tests We Cover (Ongoing Management)'
                                      ]
                                    }
                                  </div>
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      )
                    )}
                  </div>
                </div>
              )}
          </div>
        ))}
      </div>
    </div>
  );
}

