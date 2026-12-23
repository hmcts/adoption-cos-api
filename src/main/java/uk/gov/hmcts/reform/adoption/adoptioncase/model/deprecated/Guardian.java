package uk.gov.hmcts.reform.adoption.adoptioncase.model.deprecated;

import com.fasterxml.jackson.databind.PropertyNamingStrategies;
import com.fasterxml.jackson.databind.annotation.JsonNaming;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import uk.gov.hmcts.ccd.sdk.api.CCD;
import uk.gov.hmcts.ccd.sdk.type.AddressUK;
import uk.gov.hmcts.reform.adoption.adoptioncase.model.access.DefaultAccess;

import static uk.gov.hmcts.ccd.sdk.type.FieldType.Email;

@Data
@AllArgsConstructor
@NoArgsConstructor
@JsonNaming(PropertyNamingStrategies.UpperCamelCaseStrategy.class)
@Builder
@Deprecated
public class Guardian {


    @CCD(label = "Full name of contact",
        access = {DefaultAccess.class})
    private String name;

    @CCD(
        label = "Email",
        typeOverride = Email,
        access = {DefaultAccess.class}
    )
    private String email;

    @CCD(label = "Phone number",
        access = {DefaultAccess.class})
    private String phoneNumber;

    @CCD(label = "Address",
        access = {DefaultAccess.class})
    private AddressUK guardianAddress;

}
