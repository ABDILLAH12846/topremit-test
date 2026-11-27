import type { Country } from '@/api-hooks/country/country.model';
import { useCountries } from '@/api-hooks/country/country.query';
import type { Service, Speed } from '@/api-hooks/fee/fee.model';
import { useTransferFee } from '@/api-hooks/fee/fee.query';
import { useExchangeRates, useExchangeRate } from '@/api-hooks/rate/rate.query';
import { BASE_CURRENCY, DEFAULT_COUNTRY_CODE, DEBOUNCE_MS } from '@/common/constant';
import { convertAmount } from '@/common/helpers/convertAmount';
import { calculatorSchema, type CalculatorFormValues } from '@/common/schemas/calculator.schema';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import { ROUTES } from '@/common/routes';
import { useTransferStore } from '@/stores/transfer.store';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm, useWatch } from 'react-hook-form';
import { useEffect, useMemo, useRef } from 'react';
import { useRouter } from 'next/navigation';

export function useCalculatorForm() {
  const router = useRouter();
  const draft = useTransferStore((state) => state.calculator);
  const setCalculator = useTransferStore((state) => state.setCalculator);
  const lastEdited = useRef<'send' | 'receive'>('send');

  const form = useForm<CalculatorFormValues>({
    resolver: yupResolver(calculatorSchema),
    mode: 'onChange',
    defaultValues: {
      country: draft?.country ?? null,
      sendAmount: draft?.sendAmount,
      receiveAmount: draft?.receiveAmount,
      service: draft?.service ?? 'bank',
      speed: draft?.speed ?? 'regular',
    },
  });

  const { control, setValue, getValues, handleSubmit } = form;
  const country = useWatch({ control, name: 'country' });
  const sendAmount = useWatch({ control, name: 'sendAmount' });
  const receiveAmount = useWatch({ control, name: 'receiveAmount' });
  const service = useWatch({ control, name: 'service' });
  const speed = useWatch({ control, name: 'speed' });

  const ratesQuery = useExchangeRates();
  const supportedCurrencies = useMemo(
    () => new Set(Object.keys(ratesQuery.data ?? {})),
    [ratesQuery.data],
  );
  const countriesQuery = useCountries(supportedCurrencies);
  const { rate } = useExchangeRate(country?.currency ?? null);

  const debouncedAmount = useDebouncedValue(sendAmount ?? 0, DEBOUNCE_MS);
  const feeQuery = useTransferFee({ amount: debouncedAmount, service, speed });
  const fee = feeQuery.data;

  useEffect(() => {
    const countries = countriesQuery.data ?? [];
    if (getValues('country') || countries.length === 0) return;
    const fallback = countries.find((item) => item.code === DEFAULT_COUNTRY_CODE) ?? countries[0];
    if (fallback) setValue('country', fallback);
  }, [countriesQuery.data, getValues, setValue]);

  // Only the changed field's opposite is written. No field effect writes back,
  // so typing cannot create a loop.
  useEffect(() => {
    if (!rate) return;
    const values = getValues();

    if (lastEdited.current === 'send' && values.sendAmount) {
      setValue(
        'receiveAmount',
        convertAmount(values.sendAmount, rate, values.country?.currency ?? ''),
      );
    } else if (lastEdited.current === 'receive' && values.receiveAmount) {
      setValue('sendAmount', convertAmount(values.receiveAmount, 1 / rate, BASE_CURRENCY));
    }
  }, [getValues, rate, setValue]);

  function changeSend(value: number | undefined) {
    lastEdited.current = 'send';
    setValue('sendAmount', value, { shouldValidate: true, shouldDirty: true });
    setValue(
      'receiveAmount',
      value === undefined || !rate
        ? undefined
        : convertAmount(value, rate, country?.currency ?? ''),
      { shouldValidate: true },
    );
  }

  function changeReceive(value: number | undefined) {
    lastEdited.current = 'receive';
    setValue('receiveAmount', value, { shouldValidate: true, shouldDirty: true });
    setValue(
      'sendAmount',
      value === undefined || !rate ? undefined : convertAmount(value, 1 / rate, BASE_CURRENCY),
      { shouldValidate: true },
    );
  }

  const isFeeStale = debouncedAmount !== (sendAmount ?? 0);
  const isLoading = ratesQuery.isPending || countriesQuery.isPending || feeQuery.isFetching;
  const canContinue =
    form.formState.isValid &&
    country !== null &&
    rate !== null &&
    fee !== undefined &&
    !isFeeStale &&
    !isLoading &&
    !feeQuery.isError;

  const submit = handleSubmit(
    (values) => {
      if (
        !values.country ||
        !rate ||
        fee === undefined ||
        !values.sendAmount ||
        !values.receiveAmount
      ) {
        return;
      }
      setCalculator({
        country: values.country,
        sendAmount: values.sendAmount,
        receiveAmount: values.receiveAmount,
        service: values.service,
        speed: values.speed,
        rate,
        fee,
      });
      router.push(ROUTES.recipient);
    },
    (errors) => {
      if (errors.sendAmount) form.setFocus('sendAmount');
      else if (errors.receiveAmount) form.setFocus('receiveAmount');
    },
  );

  return {
    form,
    country,
    sendAmount,
    receiveAmount,
    service,
    speed,
    rate,
    fee,
    countries: countriesQuery.data ?? [],
    countriesQuery,
    ratesQuery,
    feeQuery,
    isLoading,
    canContinue,
    changeSend,
    changeReceive,
    setCountry: (value: Country | null) => setValue('country', value, { shouldDirty: true }),
    setService: (value: Service) => setValue('service', value, { shouldDirty: true }),
    setSpeed: (value: Speed) => setValue('speed', value, { shouldDirty: true }),
    submit,
    setFocus: form.setFocus,
  };
}
